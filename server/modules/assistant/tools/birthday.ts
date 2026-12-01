import { BirthdayService } from "@server/modules/birthday/service/events";

import { z } from "zod";

import { guardedTool, type ToolContext } from "./guard";

const LIST = "GET /api/birthday/list";
const CREATE = "POST /api/birthday/";
const UPDATE = "PATCH /api/birthday/:id";
const DELETE = "DELETE /api/birthday/:id";

const MONTHS = [
  "janeiro",
  "fevereiro",
  "março",
  "abril",
  "maio",
  "junho",
  "julho",
  "agosto",
  "setembro",
  "outubro",
  "novembro",
  "dezembro",
];

interface BirthdayRow {
  id: string;
  title: string;
  month: number;
  day: number;
}

function toView(row: BirthdayRow) {
  return {
    id: row.id,
    titulo: row.title,
    mes: row.month,
    dia: row.day,
    data: `${String(row.day).padStart(2, "0")}/${String(row.month).padStart(2, "0")}`,
    quando: `${row.day} de ${MONTHS[row.month - 1]}`,
  };
}

export function birthdayTools(ctx: ToolContext) {
  return [
    guardedTool(ctx, {
      name: "listar_aniversarios",
      description: "Lista os aniversários cadastrados, ordenados por mês e dia.",
      routeKeys: [LIST],
      inputSchema: z.object({
        mes: z
          .number()
          .int()
          .min(1)
          .max(12)
          .optional()
          .describe("Filtra por mês (1-12)"),
      }),
      execute: async ({ mes }) => {
        const rows = (await BirthdayService.list()) as BirthdayRow[];
        const filtered = mes ? rows.filter((row) => row.month === mes) : rows;
        return { aniversarios: filtered.map(toView) };
      },
      summarize: (_input, output) =>
        `Listou ${output.aniversarios.length} aniversários`,
    }),

    guardedTool(ctx, {
      name: "adicionar_aniversario",
      description: "Cadastra um aniversário (repete todo ano).",
      routeKeys: [CREATE],
      write: true,
      inputSchema: z.object({
        nome: z.string().min(1).describe("Nome/título do aniversário"),
        dia: z.number().int().min(1).max(31),
        mes: z.number().int().min(1).max(12),
      }),
      execute: async (input) => {
        const [row] = (await BirthdayService.create({
          title: input.nome,
          month: input.mes,
          day: input.dia,
        })) as BirthdayRow[];
        if (!row) return { error: "Não foi possível cadastrar o aniversário." };
        return { aniversario: toView(row) };
      },
      summarize: (input) => `Cadastrou o aniversário de ${input.nome}`,
    }),

    guardedTool(ctx, {
      name: "editar_aniversario",
      description: "Edita o título, o dia e o mês de um aniversário.",
      routeKeys: [UPDATE],
      write: true,
      inputSchema: z.object({
        id: z.string().describe("Id do aniversário (use listar_aniversarios)"),
        nome: z.string().min(1),
        dia: z.number().int().min(1).max(31),
        mes: z.number().int().min(1).max(12),
      }),
      execute: async (input) => {
        const row = (await BirthdayService.update(input.id, {
          title: input.nome,
          month: input.mes,
          day: input.dia,
        })) as BirthdayRow | undefined;
        if (!row) return { error: `Aniversário "${input.id}" não encontrado.` };
        return { aniversario: toView(row) };
      },
      summarize: (input) => `Editou o aniversário de ${input.nome}`,
    }),

    guardedTool(ctx, {
      name: "remover_aniversario",
      description: "Remove um aniversário cadastrado.",
      routeKeys: [DELETE],
      write: true,
      inputSchema: z.object({
        id: z.string().describe("Id do aniversário (use listar_aniversarios)"),
      }),
      execute: async ({ id }) => {
        const row = (await BirthdayService.remove(id)) as BirthdayRow | undefined;
        if (!row) return { error: `Aniversário "${id}" não encontrado.` };
        return { removido: id };
      },
      summarize: (input) => `Removeu o aniversário ${input.id}`,
    }),
  ];
}
