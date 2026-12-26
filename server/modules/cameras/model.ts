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
  upnp: z.boolean().optional().meta({ title: "UPnP on (true) or off (false)" }),
  cloud: z.boolean().optional().meta({
    title: "Cloud/P2P on (true) or off (false)",
    description: "NetWork.Nat (XMeye cloud). Off: the iCSee/XMEye app loses remote access.",
  }),
  onvifPassword: z.boolean().optional().meta({
    title: "Require password on ONVIF (true) or not (false)",
    description: "NetWork.OnvifPwdCheckout. Off: the ONVIF service (port 8899, used by e.g. Frigate) accepts any credentials.",
  }),
  ntpServer: z
    .string()
    .regex(/^[\w.-]+$/)
    .optional()
    .meta({ title: "NTP server", example: "a.st1.ntp.br" }),
});

export type NetworkSettingsInput = z.infer<typeof networkSettingsBody>;

export const cameraUserBody = z.object({
  name: z.string().min(1).meta({ title: "User name", example: "operador" }),
  password: z.string().min(1).meta({ title: "Password", description: "Sent to the camera as the Sofia hash; Integra never stores it." }),
  group: z.string().min(1).optional().meta({ title: "Group", description: 'Must be one of the camera\'s groups (see "list groups"). Defaults to "user".' }),
  memo: z.string().optional().meta({ title: "Memo" }),
  sharable: z.boolean().optional().meta({ title: "Sharable", description: "Whether the account can be used by more than one session at a time." }),
});

export type CameraUserInput = z.infer<typeof cameraUserBody>;

export const cameraUserUpdateBody = z.object({
  newName: z.string().min(1).optional().meta({ title: "New name" }),
  memo: z.string().optional().meta({ title: "Memo" }),
  group: z.string().min(1).optional().meta({ title: "Group" }),
  sharable: z.boolean().optional().meta({ title: "Sharable" }),
});

export type CameraUserUpdateInput = z.infer<typeof cameraUserUpdateBody>;

export const cameraPasswordBody = z.object({
  oldPassword: z.string().min(1).meta({ title: "Current password of that user" }),
  newPassword: z.string().min(1).meta({ title: "New password" }),
});

export type CameraPasswordInput = z.infer<typeof cameraPasswordBody>;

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

export const ptzBody = z.object({
  command: z.enum(["MOVE_UP", "MOVE_DOWN", "MOVE_LEFT", "MOVE_RIGHT", "ZOOM_IN", "ZOOM_OUT", "STOP"]).meta({
    title: "PTZ command",
    description: "Same vocabulary Frigate's ONVIF PTZ used: a MOVE_/ZOOM_ verb starts moving, STOP stops every axis.",
  }),
});

export const recordingsQuery = z.object({
  date: z.iso.date().meta({ title: "Day", example: "2026-12-13" }),
});

/** "/idea0/2026-12-13/001/00.34.49-00.35.01[M][@198d][0].h264": the day and the times the playback claim needs. */
export const RECORDING_FILE = /^\/idea\d+\/(\d{4}-\d{2}-\d{2})\/\d+\/(\d{2})\.(\d{2})\.(\d{2})-(\d{2})\.(\d{2})\.(\d{2})\[[^/]*\.h264$/;

export const recordingFileQuery = z.object({
  file: z
    .string()
    .regex(RECORDING_FILE)
    .meta({ title: "File", description: "The file name from the recordings list.", example: "/idea0/2026-12-13/001/00.34.49-00.35.01[M][@198d][0].h264" }),
});

export const recordingPrepareBody = recordingFileQuery.extend({
  size: z.number().int().positive().meta({ title: "Size (KiB)", description: "From the recordings list; drives the progress bar." }),
});

/** The catalog's own file name ("20261213_003449.mp4"), not an SD-card path: used by the catalog routes only. */
export const catalogFileQuery = z.object({
  file: z.string().min(1).meta({ title: "File", description: "The file name from the catalog (events/recordings/summary).", example: "20261213_003449.mp4" }),
});

export const recordingsSummaryQuery = z.object({
  timezone: z.string().regex(/^[\w/+-]+$/).meta({ title: "IANA timezone", example: "America/Sao_Paulo" }),
});

export const motionQuery = z.object({
  after: z.coerce.number().meta({ title: "After (unix seconds)" }),
  before: z.coerce.number().meta({ title: "Before (unix seconds)" }),
});

export const eventsQuery = z.object({
  limit: z.coerce.number().int().min(1).max(100).default(30),
  before: z.coerce.number().optional(),
  after: z.coerce.number().optional(),
});

export const recordingAtQuery = z.object({
  time: z.coerce.number().meta({ title: "Instant (unix seconds)" }),
});

export const recordingAfterQuery = z.object({
  after: z.coerce.number().meta({ title: "After (unix seconds)" }),
});

export const formatBody = z.object({
  confirm: z.literal("FORMATAR").meta({ title: "Confirmation", description: 'Must be "FORMATAR".' }),
});
