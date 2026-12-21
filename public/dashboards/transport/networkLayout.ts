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
    "Jardim Planalto", "Vila União", "Vila Tolstói", "Camilo Haddad", ["São Lucas", 724.3, 474], "Oratório",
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

export type Point = [number, number];
/** `flat`: the stop sits on a horizontal stretch, where names are written slanted so they don't collide. */
export interface Stop { name: string; at: Point; flat: boolean }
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

/** Whether `at` lies on a horizontal segment of `path`. */
export const onFlat = (path: Point[], at: Point) =>
  path.some((a, i) => {
    const b = path[i + 1];
    return b !== undefined && Math.abs(a[1] - b[1]) < 0.5 && Math.abs(at[1] - a[1]) < 0.5 &&
      at[0] >= Math.min(a[0], b[0]) && at[0] <= Math.max(a[0], b[0]);
  });

/** Resolves every line's path and the position of each of its stations. */
export function layOut(layout = LAYOUT): LaidOutLine[] {
  return layout.map(({ code, entries }) => {
    const path: Point[] = [];
    const stops: Omit<Stop, "flat">[] = [];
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
    // A line ending eastwards is named after its end, so the name never slants over the stop before it.
    const eastEnd = (at: Point) =>
      (at === path[0] && path[1]![0] < at[0]) || (at === path.at(-1) && path.at(-2)![0] < at[0]);
    return { code, path, stops: stops.map((s) => ({ ...s, flat: onFlat(path, s.at) && !eastEnd(s.at) })) };
  });
}
