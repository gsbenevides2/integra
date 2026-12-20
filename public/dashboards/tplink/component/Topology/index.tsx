import React, { useMemo } from "react";

import {
  buildTopology,
  type TopologyDevice,
  type TopologyKind,
  type TopologyNode,
  type TopologyOnlineDevice,
  type TopologyTuyaDevice,
} from "./buildTopology";
import { iconFor } from "./icons";
import { layoutTree } from "./layoutTree";

interface Props {
  devices: TopologyDevice[];
  onlineDevices: TopologyOnlineDevice[];
  wan: { wanIp?: string; connectionStatus?: string } | null;
  tuyaDevices?: TopologyTuyaDevice[];
  /** A registered device was clicked: open its card. */
  onSelect?: (node: TopologyNode) => void;
}

const NODE_W = 300;
const NODE_H = 58;
const COL_GAP = 330;
const ROW_GAP = 72;
const PAD = 16;

const KIND_LABEL: Record<TopologyKind, string> = {
  internet: "Internet",
  router: "Roteador",
  client: "Cliente",
};

const clip = (text: string, max: number) => (text.length > max ? `${text.slice(0, max - 1)}…` : text);

export function Topology({ devices, onlineDevices, wan, tuyaDevices, onSelect }: Props) {
  const topology = useMemo(
    () => buildTopology(devices, onlineDevices, wan, tuyaDevices),
    [devices, onlineDevices, wan, tuyaDevices],
  );
  const cells = useMemo(() => layoutTree(topology), [topology]);
  const pos = new Map(
    [...cells].map(([id, c]) => [id, { x: PAD + c.column * COL_GAP, y: PAD + c.row * ROW_GAP }]),
  );
  const columns = Math.max(...[...cells.values()].map((c) => c.column));
  const rows = Math.max(...[...cells.values()].map((c) => c.row));
  const width = PAD * 2 + columns * COL_GAP + NODE_W;
  const height = PAD * 2 + rows * ROW_GAP + NODE_H;

  return (
    <div className="flex flex-col gap-2">
      <h2 className="text-sm font-semibold text-mist-300">Topologia</h2>
      <div className="overflow-auto rounded-md bg-gray-800 p-1">
        <svg
          role="img"
          aria-label="Topologia da rede"
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          className="mx-auto"
        >
          {topology.edges.map((e) => {
            const a = pos.get(e.from)!;
            const b = pos.get(e.to)!;
            const x1 = a.x + NODE_W;
            const y1 = a.y + NODE_H / 2;
            const x2 = b.x;
            const y2 = b.y + NODE_H / 2;
            const mid = (x1 + x2) / 2;
            return (
              <path
                key={`${e.from}>${e.to}`}
                data-testid="topology-edge"
                d={`M${x1},${y1} C${mid},${y1} ${mid},${y2} ${x2},${y2}`}
                fill="none"
                strokeWidth={2}
                strokeDasharray={e.online ? undefined : "4 4"}
                className={e.online ? "stroke-green-700" : "stroke-red-800"}
              />
            );
          })}
          {topology.nodes.map((n) => {
            const p = pos.get(n.id)!;
            const Icon = iconFor(n);
            const openable = !!onSelect && !!n.deviceId;
            const detail = [n.via, n.ip].filter(Boolean).join(" · ") || KIND_LABEL[n.kind];
            const title = [KIND_LABEL[n.kind], n.label, detail, n.mac].filter(Boolean).join(": ");
            const textW = NODE_W - 52;
            return (
              <g key={n.id} data-testid="topology-node" transform={`translate(${p.x},${p.y})`}>
                <title>{title}</title>
                <g
                  {...(openable && {
                    role: "button",
                    tabIndex: 0,
                    "aria-label": `Abrir ${n.label}`,
                    onClick: () => onSelect(n),
                    onKeyDown: (e: React.KeyboardEvent) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onSelect(n);
                      }
                    },
                  })}
                  className={openable ? "group cursor-pointer outline-none" : undefined}
                >
                  <rect
                    width={NODE_W}
                    height={NODE_H}
                    rx={6}
                    strokeWidth={1.5}
                    className={`
                      fill-gray-900
                      ${n.online ? "stroke-green-600" : "stroke-red-800"}
                      ${openable ? `
                        group-hover:fill-gray-700
                        group-focus-visible:stroke-white
                      ` : ""}
                    `}
                  />
                  <Icon
                    x={12}
                    y={(NODE_H - 28) / 2}
                    width={28}
                    height={28}
                    className={n.online ? "stroke-green-500" : "stroke-red-500"}
                  />
                  <text x={52} y={22} className="fill-mist-200 text-xs">
                    {clip(n.label, Math.floor(textW / 7.5))}
                  </text>
                  <text x={52} y={37} className="fill-mist-400 text-[10px]">
                    {clip(detail, Math.floor(textW / 5.7))}
                  </text>
                  {n.mac && (
                    <text x={52} y={50} className="
                      fill-mist-500 font-mono text-[10px]
                    ">
                      {n.mac}
                    </text>
                  )}
                </g>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
