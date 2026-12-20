import React, { useState } from "react";

import type { LineOverview } from "@server/modules/nearby-bus/model";

import { BusLines } from "./BusLines";
import { NearbyBusDashboard } from "./index";

/** Nearby stops with their map, then every line's timetable; lines added below show up on the map. */
export function EmtuTab() {
  const [extraLines, setExtraLines] = useState<LineOverview[]>([]);
  return (
    <>
      <NearbyBusDashboard extraLines={extraLines} />
      <BusLines onExtraLinesChange={setExtraLines} />
    </>
  );
}
