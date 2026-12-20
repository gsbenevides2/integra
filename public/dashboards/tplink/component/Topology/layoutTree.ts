import type { Topology } from "./buildTopology";

export interface Cell {
  column: number;
  /** May be fractional: a router is centred on its children. */
  row: number;
}

/**
 * Left-to-right tree: Internet, controller, agents by depth, and every client in the
 * last column. Rows come from a depth-first walk, so a router sits in the middle of its
 * children. Edges are parent first, in display order.
 */
export function layoutTree({ nodes, edges }: Topology): Map<string, Cell> {
  const kind = new Map(nodes.map((n) => [n.id, n.kind]));
  const children = new Map<string, string[]>();
  for (const e of edges) children.set(e.from, [...(children.get(e.from) ?? []), e.to]);

  const depth = new Map<string, number>([["internet", 0]]);
  for (const e of edges) depth.set(e.to, depth.get(e.from)! + 1);
  const lastColumn = Math.max(...[...depth].filter(([id]) => kind.get(id) === "router").map(([, d]) => d)) + 1;

  const cells = new Map<string, Cell>();
  let nextRow = 0;
  const place = (id: string): number => {
    const column = kind.get(id) === "client" ? lastColumn : depth.get(id)!;
    const kids = children.get(id) ?? [];
    const row = kids.length ? (kids.map(place).reduce((a, b) => a + b, 0)) / kids.length : nextRow++;
    cells.set(id, { column, row });
    return row;
  };
  place("internet");
  return cells;
}
