import { boolean, integer, pgSchema, text, timestamp } from "drizzle-orm/pg-core";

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
