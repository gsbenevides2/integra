import React from "react";

import type { LegStatus } from "@server/modules/motiva-trilhos/model";


export const LINE_COLORS: Record<string, string> = { "4": "#f5c518", "9": "#00a86b" };

export function LegCard({ leg }: { leg: LegStatus }) {
  return (
    <div className="flex items-center gap-3 rounded-md bg-gray-800 p-3 text-sm">
      <span
        className="rounded-md px-2 py-0.5 text-base font-bold text-gray-950"
        style={{ backgroundColor: LINE_COLORS[leg.line] }}
      >
        {leg.line}
      </span>
      <p className="flex-1 text-base">{leg.label}</p>
      {leg.etaMin === undefined ? (
        <span className="text-mist-400">Sem previsão</span>
      ) : (
        <span className="text-2xl font-semibold">
          {leg.etaMin === 0 ? "Chegando" : `${leg.etaMin} min`}
        </span>
      )}
    </div>
  );
}
