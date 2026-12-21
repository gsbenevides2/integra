// Schematic of the metropolitan rail network, traced from the official "Mapa do Transporte
// Metropolitano" (metro.sp.gov.br, July 2026). Coordinates are in that map's units.
//
// Each line is its stations in order. A station given as [name, x, y] is pinned there; [x, y] is a
// bend with no station; a bare name is spaced evenly along the path between its pinned neighbours.
// Lines sharing a station each pass at their own point, side by side as on the official map; the
// same name on several lines makes it an interchange. A branch is one more entry with the line's code.

type Entry = string | [name: string, x: number, y: number] | [x: number, y: number];

export const LAYOUT: { code: number; entries: Entry[] }[] = [
  { code: 1, entries: [
    ["Jabaquara", 480, 726.7], ["Conceição", 480, 692], "São Judas", ["Saúde", 480, 657.3],
    ["Praça da Árvore", 480, 622.3], ["Santa Cruz", 480, 595.7], "Vila Mariana", ["Ana Rosa", 480, 535],
    ["Paraíso", 462.7, 517.7], "Vergueiro", "São Joaquim", "Japão-Liberdade", ["Sé", 462.7, 440],
    ["São Bento", 462.7, 404], ["Luz", 462.7, 368.7], ["Tiradentes", 462.7, 316.7], "Armênia",
    "Portuguesa-Tietê", "Carandiru", ["Santana", 462.7, 246.7], "Jardim São Paulo", "Parada Inglesa",
    ["Tucuruvi", 516.7, 194],
  ] },
  { code: 2, entries: [
    ["Vila Prudente", 663.3, 474], ["Tamanduateí", 663.3, 500], [663.3, 514], [633.3, 544.3],
    ["Sacomã", 628.3, 544.3], "Alto do Ipiranga", "Santos-Imigrantes", ["Chácara Klabin", 532.3, 544.3],
    ["Ana Rosa", 480, 544.3], ["Paraíso", 462.7, 527], [433.4, 497.7], ["Brigadeiro", 419, 497.7],
    ["Trianon-Masp", 375, 497.7], ["Consolação", 329.3, 497.7], "Clínicas", "Sumaré",
    ["Vila Madalena", 270, 439],
  ] },
  { code: 3, entries: [
    ["Palmeiras-Barra Funda", 383.3, 378.3], ["Marechal Deodoro", 383.3, 396], "Santa Cecília",
    ["República", 401.7, 412.7], ["Anhangabaú", 420, 430.7], ["Sé", 462.7, 430.7], [480, 430.7],
    ["Pedro II", 502, 408.7], ["Brás", 550, 360], [558, 351.7], "Bresser-Mooca", "Belém",
    ["Tatuapé", 611, 351.7], "Carrão", ["Penha", 680.7, 351.7], ["Vila Matilde", 724.3, 351.7],
    "Guilhermina-Esperança", "Patriarca", "Artur Alvim", ["Corinthians-Itaquera", 767.3, 351.7],
  ] },
  { code: 4, entries: [
    ["Luz", 462.7, 360], [455, 360], ["República", 397.7, 417.3], ["Higienópolis-Mackenzie", 366.7, 447.7],
    ["Paulista", 322.7, 491.7], [314.5, 500], ["Oscar Freire", 270.7, 500], "Fradique Coutinho",
    ["Faria Lima", 218.3, 500], ["Pinheiros", 192.3, 500], ["Butantã", 140, 500], "São Paulo-Morumbi",
    ["Vila Sônia", 87.3, 500],
  ] },
  { code: 5, entries: [
    ["Capão Redondo", 106, 700], "Campo Limpo", "Vila das Belezas", ["Giovanni Gronchi", 157.7, 648.3],
    ["Santo Amaro", 192.3, 648.3], "Largo Treze", "Adolfo Pinheiro", ["Alto da Boa Vista", 270.7, 648.3],
    [280, 648.3], "Borba Gato", "Brooklin", ["Campo Belo", 324.7, 603.6], [341, 587.3],
    ["Eucaliptos", 349.3, 587.3], "Moema", "AACD-Servidor", "Hospital São Paulo", ["Santa Cruz", 480, 587.3],
    ["Chácara Klabin", 523.3, 544.3],
  ] },
  { code: 6, entries: [
    ["João Paulo I", 315, 299.3], ["Freguesia do Ó", 322.7, 308], "Santa Marina", ["Água Branca", 322.7, 359.3],
    "SESC-Pompeia", ["Perdizes", 322.7, 412.7],
  ] },
  { code: 7, entries: [
    ["Jundiaí", 209.3, 151.7], [227, 168], ["Várzea Paulista", 227, 176.7], "Campo Limpo Paulista",
    "Botujuru", "Francisco Morato", "Baltazar Fidélis", "Franco da Rocha", "Caieiras", "Perus", "Vila Aurora",
    ["Jaraguá", 227, 256], "Vila Clarice", ["Pirituba", 227, 308.7], "Piqueri", [277.6, 359.3],
    ["Lapa", 288.3, 359.3], ["Água Branca", 331.7, 359.3], ["Palmeiras-Barra Funda", 383.3, 360],
  ] },
  { code: 8, entries: [
    ["Júlio Prestes", 401.7, 369], ["Palmeiras-Barra Funda", 383.3, 369], ["Lapa-Senac", 296.7, 369],
    "Domingos de Moraes", "Imperatriz Leopoldina", ["Presidente Altino", 210, 369], ["Osasco", 192.7, 369],
    "Comandante Sampaio", "Quitaúna", "General Miguel Costa", "Carapicuíba", "Santa Terezinha", "Antônio João",
    ["Barueri", 131, 369], "Jardim Belval", "Jardim Silveira", "Jandira", "Sagrado Coração",
    "Engenheiro Cardoso", ["Itapevi", 61, 369], "Santa Rita", "Ambuitá", ["Amador Bueno", 34.7, 369],
  ] },
  { code: 9, entries: [
    ["Varginha", 192.3, 780], "Mendes-Vila Natal", "Grajaú", "Primavera-Interlagos", "Autódromo",
    "Jurubatuba", "Socorro", ["Santo Amaro", 192.3, 656.7], "João Dias", "Granja Julieta",
    ["Morumbi", 192.3, 595.7], "Berrini", "Vila Olímpia", "Cidade Jardim", "Hebraica-Rebouças",
    ["Pinheiros", 192.3, 491], "Cidade Universitária", "Villa Lobos-Jaguaré", ["Ceasa", 192.3, 412.7],
    [192.3, 405], [210, 387.3], ["Presidente Altino", 210, 377.3], ["Osasco", 192.7, 377.3],
  ] },
  { code: 10, entries: [
    ["Rio Grande da Serra", 881.7, 726.7], "Ribeirão Pires", "Guapituba", "Mauá", "Capuava",
    ["Santo André", 758.3, 604.3], "Prefeito Saladino", "Utinga", "São Caetano do Sul",
    ["Tamanduateí", 663.3, 509.3], ["Ipiranga", 610, 455], ["Juventus-Mooca", 566.7, 411.7],
    [566.7, 368.4], ["Brás", 550, 351.7], ["Luz", 462.7, 351.7],
    ["Palmeiras-Barra Funda", 383.3, 351.7],
  ] },
  { code: 11, entries: [
    ["Palmeiras-Barra Funda", 383.3, 342.7], ["Luz", 462.7, 342.7], ["Brás", 550, 342.7],
    ["Tatuapé", 611, 342.7], ["Corinthians-Itaquera", 767.3, 342.7], ["Dom Bosco", 785, 342.7],
    "José Bonifácio", "Guaianases", "Antonio Gianetti Neto", ["Ferraz de Vasconcelos", 820, 342.7],
    [828.3, 342.7], "Poá", ["Calmon Viana", 855, 316.7], ["Suzano", 872.7, 316.7], "Jundiapeba",
    "Braz Cubas", "Mogi das Cruzes", ["Estudantes", 907.7, 316.7],
  ] },
  { code: 12, entries: [
    ["Brás", 550, 334], ["Tatuapé", 611, 334], ["Engenheiro Goulart", 680.7, 265], "USP Leste",
    "Comendador Ermelino", "São Miguel Paulista", "Jardim Helena-Vila Mara", ["Itaim Paulista", 811.3, 265],
    "Jardim Romano", "Engenheiro Manoel Feio", "Itaquaquecetuba", "Aracaré", ["Calmon Viana", 855, 308.3],
  ] },
  { code: 13, entries: [
    ["Engenheiro Goulart", 680.7, 256], ["Guarulhos-Cecap", 759, 177.7], ["Aeroporto-Guarulhos", 776.7, 160],
  ] },
  { code: 15, entries: [
    ["Jardim Colonial", 846.7, 535], ["São Mateus", 828.3, 535], "Fazenda da Juta", ["Sapopemba", 785, 535],
    ["Jardim Planalto", 759, 508.7], "Vila União", "Vila Tolstói", "Camilo Haddad", ["São Lucas", 724.3, 474], "Oratório",
    ["Vila Prudente", 671.7, 474],
  ] },
  // At Campo Belo the 5 and the 17 cross: the 5's stop is the crossing, the 17's sits just before it on its
  // own diagonal, so the interchange pill runs along the 17 instead of at an odd angle.
  { code: 17, entries: [
    ["Washington Luís", 383.3, 662.3], ["Brooklin Paulista", 358.3, 637.3], "Vereador José Diniz", ["Campo Belo", 319.7, 598.7], [307.7, 586.7], ["Vila Cordeiro", 287.7, 586.7],
    "Chucri Zaidan", ["Morumbi", 192.3, 586.7],
  ] },
  // The 17's branch to the airport, off the Brooklin Paulista–Washington Luís stretch.
  { code: 17, entries: [["Brooklin Paulista", 358.3, 637.3], [369.3, 648.3], ["Aeroporto de Congonhas", 393.3, 648.3]] },
];

/** Separate stations joined by a walkway, drawn as one pill between them as on the official map. */
export const TRANSFERS: [string, string][] = [["Paulista", "Consolação"]];

export type Point = [number, number];
export interface Stop { name: string; at: Point }
export interface LaidOutLine { code: number; path: Point[]; stops: Stop[] }

const dist = (a: Point, b: Point) => Math.hypot(a[0] - b[0], a[1] - b[1]);

/** The point `d` along a polyline (its end when `d` overshoots). */
export function along(path: Point[], d: number): Point {
  for (let i = 1; i < path.length; i++) {
    const [a, b] = [path[i - 1]!, path[i]!];
    const len = dist(a, b);
    if (d <= len) return [a[0] + ((b[0] - a[0]) * d) / len, a[1] + ((b[1] - a[1]) * d) / len];
    d -= len;
  }
  return path.at(-1)!;
}

/** Resolves every line's path and the position of each of its stations. */
export function layOut(layout = LAYOUT): LaidOutLine[] {
  return layout.map(({ code, entries }) => {
    const path: Point[] = [];
    const stops: Stop[] = [];
    let pending: string[] = []; // unpinned stations since the last pinned one
    let span: Point[] = []; // path since the last pinned station
    for (const e of entries) {
      if (typeof e === "string") {
        pending.push(e);
        continue;
      }
      const at: Point = e.length === 3 ? [e[1], e[2]] : e;
      path.push(at);
      span.push(at);
      if (e.length === 2) continue;
      if (pending.length) {
        const total = span.slice(1).reduce((sum, p, i) => sum + dist(span[i]!, p), 0);
        pending.forEach((name, i) => stops.push({ name, at: along(span, (total * (i + 1)) / (pending.length + 1)) }));
      }
      stops.push({ name: e[0], at });
      pending = [];
      span = [at];
    }
    return { code, path, stops };
  });
}

/** The two points of an interchange farthest apart: the ends of its pill. */
export const ends = (points: Point[]): [Point, Point] => {
  const sorted = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  return [sorted[0]!, sorted.at(-1)!];
};

/** Half the drawn width of an interchange pill and of a plain stop, in map units. */
export const PILL_R = 4.25;
export const DOT_R = 1.6;

/**
 * Where each name sits on the official map, from its stop: `e`/`w` beside it (`et`/`eb`: by an interchange's
 * top/bottom point), `n`/`s` above/below it centred,
 * `ne`/`nw`/`se`/`sw` above/below it running off to one side, all lying flat; a trailing `2` breaks the name
 * in two lines. Slanted names rise to the right: `/ne` starts at the stop, `/sw` ends at it; `\se` falls from it.
 * A station not listed is named to its right. To nudge a name, give `[dir, dx, dy]` in map units
 * (x grows right, y grows down): `Luz: ["eb", 0, -2]` lifts it 2.
 */
type Dir = "e" | "et" | "eb" | "w" | "n" | "s" | "ne" | "nw" | "se" | "sw" | "/ne" | "/sw" | "\\se";
type Spec = Dir | `${Dir}2`;
export const LABELS: Record<string, Spec | [spec: Spec, dx: number, dy: number]> = {
  // 1
  "Vila Mariana": "w2", "São Bento": "w", Tiradentes: "w", Armênia: "w", "Portuguesa-Tietê": "w", Carandiru: "w",
  Santana: "w", "Jardim São Paulo": ["w", 0, -1.5], "Parada Inglesa": ["w", 0, -1.5],
  Tucuruvi: ["w", 0, -1.5], "Ana Rosa": ["w", -2, 4], Sé: ["e", 0, 5], "Santa Cruz": ["e", 0, 5], Paraíso: ["e", 1.5, -4],
  // 2
  Sacomã: "s", "Alto do Ipiranga": "n2", "Santos-Imigrantes": "s2", "Chácara Klabin": "n2", Brigadeiro: "s",
  "Trianon-Masp": "s2", Consolação: ["s", 0, 1.5], Clínicas: "w", Sumaré: "w", "Vila Madalena": "n2", "Vila Prudente": ["se2", 4, 0], Tamanduateí: ["e", 0, 4],
  // 3
  "Palmeiras-Barra Funda": "n2", "Marechal Deodoro": "w", "Santa Cecília": "w", República: "w", Anhangabaú: "s",
  "Pedro II": ["e", -0.5, 0.75], Brás: "n", Tatuapé: "et", Luz: "eb", "Bresser-Mooca": ["\\se", 0, 0.5], Belém: ["\\se", 0, 0.5], Carrão: "s", Penha: "s", "Vila Matilde": ["\\se", 0, 0.75],
  "Guilhermina-Esperança": "\\se", Patriarca: "\\se", "Artur Alvim": "\\se", "Corinthians-Itaquera": "n2",
  // 4
  "Higienópolis-Mackenzie": ["w2", -1, -1], Paulista: ["nw", -5.25, 4.75], "Oscar Freire": "n2", "Fradique Coutinho": "s2", "Faria Lima": "n2",
  Pinheiros: ["w", 0, -5], Butantã: "s", "São Paulo-Morumbi": "n2", "Vila Sônia": "s",
  // 5
  "Campo Limpo": "w", "Vila das Belezas": "w", "Giovanni Gronchi": "w", "Santo Amaro": ["sw2", -5, -8], "Largo Treze": "s2",
  "Adolfo Pinheiro": "n2", "Alto da Boa Vista": "s2", "Borba Gato": ["e2", 0.25, 1.5], Brooklin: "w", "Campo Belo": ["e", -0.5, 2.5], Eucaliptos: "n", Moema: "s",
  "AACD-Servidor": "n2", "Hospital São Paulo": "s2",
  // 6
  "João Paulo I": "w", "Freguesia do Ó": "w", "Santa Marina": "w", "Água Branca": ["ne2", 3, 0], "SESC-Pompeia": "w",
  Perdizes: "w",
  // 7
  Jundiaí: "w", "Várzea Paulista": "w", "Campo Limpo Paulista": "w", Botujuru: "w", "Francisco Morato": "w",
  "Baltazar Fidélis": "w", "Franco da Rocha": "w", Caieiras: "w", Perus: "w", "Vila Aurora": "w", Jaraguá: "w",
  "Vila Clarice": "w2", Pirituba: "w", Lapa: "n",
  // 8
  "Júlio Prestes": "e2", "Lapa-Senac": "s", "Domingos de Moraes": "/sw", "Imperatriz Leopoldina": "/sw",
  "Presidente Altino": "/ne", Osasco: "/ne", "Comandante Sampaio": "/ne", Quitaúna: "/ne",
  "General Miguel Costa": "/ne", Carapicuíba: "/sw", "Santa Terezinha": "/ne", "Antônio João": "/ne", Barueri: "/sw",
  "Jardim Belval": "/ne", "Jardim Silveira": "/ne", Jandira: "/sw", "Sagrado Coração": "/ne",
  "Engenheiro Cardoso": "/ne", Itapevi: "/sw", "Santa Rita": "/ne", Ambuitá: "/ne", "Amador Bueno": "/ne",
  // 9
  "João Dias": "w", "Granja Julieta": "w", Morumbi: ["w", 0, -4.5], Berrini: "w", "Vila Olímpia": "w", "Cidade Jardim": "w",
  "Hebraica-Rebouças": "w2", "Cidade Universitária": "w2", "Villa Lobos-Jaguaré": "w2", Ceasa: "w",
  // 10
  "Rio Grande da Serra": ["w", 1, 1.5], "Ribeirão Pires": "w", "Santo André": ["w", 0, 0.75], Capuava: ["e", 0, -1.5], Mauá: ["e", 0, -1.5], Guapituba: ["e", 0, -1.5],
  "Prefeito Saladino": ["e", 0, -1.5], Utinga: ["e", 0, -1.5], "São Caetano do Sul": ["e", 0, -1.5],
  Ipiranga: ["e", 0, -1.5], "Juventus-Mooca": ["e", 0, -1.5],
  // 11
  "Dom Bosco": "\\se", "José Bonifácio": "\\se", Guaianases: "\\se", "Antonio Gianetti Neto": "\\se",
  "Ferraz de Vasconcelos": "\\se", Poá: "nw", "Calmon Viana": "w", Suzano: "/sw", Jundiapeba: "/sw",
  "Braz Cubas": "/sw", "Mogi das Cruzes": "/sw", Estudantes: "/sw",
  // 12
  "Engenheiro Goulart": ["se2", -1.5, -1], "USP Leste": "n2", "Comendador Ermelino": "s2", "São Miguel Paulista": "n2",
  "Jardim Helena-Vila Mara": "s2", "Itaim Paulista": "n2",
  // 13
  "Guarulhos-Cecap": ["e", -2, 0.75], "Aeroporto-Guarulhos": ["e", -3, 0],
  // 15
  "São Mateus": "se", "São Lucas": ["e", 0, -0.75], "Camilo Haddad": ["e", 0, -1.5], "Vila Tolstói": ["e", 0, -1.5],
  "Vila União": ["e", 0, -1.5], "Jardim Planalto": ["e", 0, -1.5], "Fazenda da Juta": "n2", Sapopemba: "s", Oratório: "n",
  // 17
  "Brooklin Paulista": ["w2", -0.5, 0], "Vila Cordeiro": "n2", "Chucri Zaidan": "n2", "Aeroporto de Congonhas": "e2",
};

/** Where a name is written: its anchor, the centre of its first line; rotation in degrees; SVG text-anchor. */
export interface Label { x: number; y: number; angle: number; anchor: "start" | "middle" | "end"; lines: string[] }

/** Breaks a name in two at the space or hyphen nearest its middle (the hyphen stays on the first line). */
const split = (name: string) => {
  const cuts = [...name.matchAll(/[ -]/g)].map((m) => m.index!);
  const cut = cuts.sort((a, b) => Math.abs(a - name.length / 2) - Math.abs(b - name.length / 2))[0];
  return cut === undefined ? [name] : [name.slice(0, cut + (name[cut] === "-" ? 1 : 0)), name.slice(cut + 1)];
};

/** Places a station's name around its stop (one point, or one per line for an interchange) as `LABELS` says. */
export function labelFor(name: string, points: Point[], fontSize: number): Label {
  const [spec, dx, dy] = [LABELS[name] ?? "e"].flat() as [Spec, number?, number?];
  const dir = spec.replace("2", "") as Dir;
  // Abbreviated as on the official map; the full name stays the station's key and shows in its panel.
  const text = name.replace(/^Jardim /, "Jd. ").replace(/^Engenheiro /, "Engº ");
  const lines = spec.endsWith("2") ? split(text) : [text];
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const [cx, cy] = [(x0 + x1) / 2, (y0 + y1) / 2];
  const gap = (points.length > 1 ? PILL_R : DOT_R) + fontSize * 0.35;
  // Beside a stop on a diagonal the line runs on under the name: keep clear of it.
  const side = Math.max(gap, 6.5);
  const d = gap * Math.SQRT1_2;
  const lh = fontSize * 1.15;
  // A slanted name rests on its stop, as on the official map: the edge nearer the line, not the middle,
  // points at the stop (half a line height, split evenly on both axes at 45°).
  const lean = lh * 0.4 * Math.SQRT1_2;
  const above = y0 - gap - (lines.length - 0.5) * lh;
  const below = y1 + gap + lh / 2;
  const beside = cy - ((lines.length - 1) * lh) / 2;
  const at: Record<Dir, Omit<Label, "lines">> = {
    e: { x: x1 + side, y: beside, angle: 0, anchor: "start" },
    et: { x: x1 + side, y: y0, angle: 0, anchor: "start" },
    eb: { x: x1 + side, y: y1, angle: 0, anchor: "start" },
    w: { x: x0 - side, y: beside, angle: 0, anchor: "end" },
    n: { x: cx, y: above, angle: 0, anchor: "middle" },
    s: { x: cx, y: below, angle: 0, anchor: "middle" },
    ne: { x: cx, y: above, angle: 0, anchor: "start" },
    nw: { x: cx, y: above, angle: 0, anchor: "end" },
    se: { x: cx, y: below, angle: 0, anchor: "start" },
    sw: { x: cx, y: below, angle: 0, anchor: "end" },
    "/ne": { x: x1 + d - lean, y: y0 - d - lean - 0.75, angle: -45, anchor: "start" }, // a hair higher, clear of the line
    "/sw": { x: x0 - d + lean, y: y1 + d + lean, angle: -45, anchor: "end" },
    "\\se": { x: x1 + d - lean, y: y1 + d + lean, angle: 45, anchor: "start" },
  };
  const { x, y, ...rest } = at[dir];
  return { ...rest, x: x + (dx ?? 0), y: y + (dy ?? 0), lines };
}
