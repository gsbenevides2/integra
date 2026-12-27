import { birthdayTools } from "./birthday";
import { calendarTools } from "./calendar";
import { cronTools } from "./crons";
import { documentTools } from "./documents";
import { gmailTools } from "./gmail";
import type { ToolContext } from "./guard";
import { imageTools } from "./images";
import { statusTools } from "./status";
import { transitTools } from "./transit";
import { tuyaTools } from "./tuya";

export type { ToolContext } from "./guard";

/** Every tool the assistant can call, bound to the user it acts for. */
export function buildTools(ctx: ToolContext) {
  return [
    ...tuyaTools(ctx),
    ...statusTools(ctx),
    ...calendarTools(ctx),
    ...gmailTools(ctx),
    ...documentTools(ctx),
    ...birthdayTools(ctx),
    ...transitTools(ctx),
    ...cronTools(ctx),
    ...imageTools(ctx),
  ];
}
