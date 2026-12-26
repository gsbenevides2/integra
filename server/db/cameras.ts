import { boolean, bytea, index, integer, pgSchema, primaryKey, text, timestamp } from "drizzle-orm/pg-core";

export const camerasSchema = pgSchema("cameras");

/**
 * DVRIP credentials of a Xiongmai/iCSee camera, tied to its TP-Link device
 * (`tp_link_center.devices.id`): the camera is reached through any of that
 * device's registered interfaces. `password` is encrypted at rest.
 */
export const cameraDevices = camerasSchema.table("devices", {
  id: text()
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  tplinkDeviceId: text().notNull().unique(),
  port: integer().notNull().default(34567),
  username: text().notNull(),
  password: text().notNull(),
  passwordHashed: boolean().notNull().default(false),
  createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
});

/** A snapshot of each PTZ preset, taken when it is saved (or first visited), for the preset list. */
export const presetThumbnails = camerasSchema.table(
  "preset_thumbnails",
  {
    deviceId: text()
      .notNull()
      .references(() => cameraDevices.id, { onDelete: "cascade" }),
    presetId: integer().notNull(),
    jpeg: bytea().notNull(),
    takenAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.deviceId, t.presetId] })],
);

/**
 * Catalog of our own continuous recording (ffmpeg segments straight off each
 * camera's live stream), not a mirror of
 * the SD card. `hasMotion` is a cheap ffmpeg scene-change gate; `labels` is
 * only filled (YOLOv8n via OpenVINO) for segments that gate flags.
 */
export const cameraRecordings = camerasSchema.table(
  "recordings",
  {
    deviceId: text()
      .notNull()
      .references(() => cameraDevices.id, { onDelete: "cascade" }),
    /** The segment's own file name (`%Y%m%d_%H%M%S.mp4`), the natural key for a recording. */
    file: text().notNull(),
    begin: timestamp({ withTimezone: true }).notNull(),
    end: timestamp({ withTimezone: true }).notNull(),
    sizeKiB: integer().notNull(),
    hasMotion: boolean().notNull(),
    /** Object labels (COCO classes) found in the segment; empty when hasMotion is false (never scanned). */
    labels: text().array().notNull().default([]),
    /** Where the segment lives on this server's disk. */
    path: text().notNull(),
    downloadedAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.deviceId, t.file] }), index("cameras_recordings_begin_idx").on(t.begin)],
);
