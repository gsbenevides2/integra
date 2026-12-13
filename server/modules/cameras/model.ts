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

export const cameraSettingsBody = z.object({
  dayNight: z.enum(["color", "auto", "bw"]).optional().meta({ title: "Day/night mode", description: "color, auto or black and white." }),
  flip: z.boolean().optional().meta({ title: "Upside down" }),
  mirror: z.boolean().optional().meta({ title: "Mirrored" }),
  brightness: z.number().int().min(0).max(100).optional().meta({ title: "Brightness" }),
  contrast: z.number().int().min(0).max(100).optional().meta({ title: "Contrast" }),
  saturation: z.number().int().min(0).max(100).optional().meta({ title: "Saturation" }),
  motionDetection: z.boolean().optional().meta({ title: "Motion detection on the camera" }),
  motionLevel: z.number().int().min(1).max(6).optional().meta({ title: "Motion sensitivity", description: "1 (low) to 6 (high)." }),
  recordMode: z
    .enum(["always", "motion", "off"])
    .optional()
    .meta({ title: "SD recording", description: "always, motion only or off; every day, all day." }),
});

export type CameraSettingsInput = z.infer<typeof cameraSettingsBody>;

export const presetBody = z.object({
  name: z.string().trim().min(1).max(32).meta({ title: "Preset name", example: "Portão" }),
});

export const recordingsQuery = z.object({
  date: z.iso.date().meta({ title: "Day", example: "2026-12-13" }),
});

export const formatBody = z.object({
  confirm: z.literal("FORMATAR").meta({ title: "Confirmation", description: 'Must be "FORMATAR".' }),
});
