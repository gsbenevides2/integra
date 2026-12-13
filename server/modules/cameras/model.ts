import { z } from "zod";

export const cameraBody = z.object({
  tplinkDeviceId: z.string().min(1).meta({
    title: "TP-Link device",
    description: "The camera's device in the TP-Link registry; it is reached through that device's interfaces.",
  }),
  port: z.number().int().optional().meta({ title: "DVRIP port", example: 34567 }),
  username: z.string().min(1).meta({ title: "User", example: "admin" }),
  password: z.string().meta({ title: "Password", description: "Stored encrypted at rest; never returned." }),
  passwordHashed: z.boolean().optional().meta({
    title: "Password already hashed",
    description: "The password is already the 8-character Sofia hash and is sent as is.",
  }),
});

export type CameraInput = z.infer<typeof cameraBody>;

export const networkSettingsBody = z.object({
  disableUpnp: z.boolean().optional().meta({ title: "Turn UPnP off" }),
  disableCloud: z.boolean().optional().meta({
    title: "Turn cloud/P2P off",
    description: "NetWork.Nat (XMeye cloud). The iCSee/XMEye app loses remote access.",
  }),
  ntpServer: z
    .string()
    .regex(/^[\w.-]+$/)
    .optional()
    .meta({ title: "NTP server", example: "a.st1.ntp.br" }),
});

export type NetworkSettingsInput = z.infer<typeof networkSettingsBody>;
