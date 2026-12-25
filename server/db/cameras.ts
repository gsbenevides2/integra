import { boolean, bytea, index, integer, pgSchema, primaryKey, text, timestamp } from "drizzle-orm/pg-core";

export const camerasSchema = pgSchema("cameras");

/**
 * DVRIP credentials of a Xiongmai/iCSee camera, tied to its TP-Link device
 * (`tp_link_center.devices.id`): the camera is reached through any of that
 * device's registered interfaces. `password` is encrypted at rest.
 * `frigateCamera` links it to its camera in Frigate.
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
  /** The camera's name in Frigate, set by the import: links Frigate's camera page to this device. */
  frigateCamera: text().unique(),
  createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
});

/** A Frigate snapshot of each PTZ preset, taken when it is saved (or first visited), for the preset list. */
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
 * Our own mirror of the camera's SD recordings (the camera keeps the originals
 * on its own card regardless; this is the server-side copy, replacing
 * Frigate's `record` role). `hasMotion` is read straight off the firmware's
 * own event tag on the file name (`[M]` vs `[R]`), not computed here.
 */
export const cameraRecordings = camerasSchema.table(
  "recordings",
  {
    deviceId: text()
      .notNull()
      .references(() => cameraDevices.id, { onDelete: "cascade" }),
    /** The camera's own file name (SD card path), the natural key for a recording. */
    file: text().notNull(),
    begin: timestamp({ withTimezone: true }).notNull(),
    end: timestamp({ withTimezone: true }).notNull(),
    sizeKiB: integer().notNull(),
    hasMotion: boolean().notNull(),
    /** Where the converted MP4 lives on this server's disk. */
    path: text().notNull(),
    downloadedAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.deviceId, t.file] }), index("cameras_recordings_begin_idx").on(t.begin)],
);
