import { boolean, integer, pgSchema, text, timestamp } from "drizzle-orm/pg-core";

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
