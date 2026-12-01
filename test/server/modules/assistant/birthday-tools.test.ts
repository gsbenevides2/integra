import * as authz from "@server/shared/authz";

import {
  afterEach,
  beforeEach,
  describe,
  expect,
  spyOn,
  test,
} from "bun:test";

import { makeContext, runTool } from "./helpers";

const { birthdayTools } = await import(
  "@server/modules/assistant/tools/birthday"
);
const { BirthdayService } = await import(
  "@server/modules/birthday/service/events"
);

const spies: { mockRestore: () => void }[] = [];
const spy = (obj: object, key: string): any => {
  const s = spyOn(obj as never, key as never);
  spies.push(s);
  return s;
};

const row = { id: "1", title: "João", month: 5, day: 17, createdAt: new Date(), updatedAt: new Date() };

beforeEach(() => spy(authz, "hasRouteGrant").mockResolvedValue(true));
afterEach(() => spies.splice(0).forEach((s) => s.mockRestore()));

describe("birthday tools", () => {
  test("listar_aniversarios lists all, or one month", async () => {
    spy(BirthdayService, "list").mockResolvedValue([row, { ...row, id: "2", month: 6 }]);
    const ctx = makeContext();
    const tools = birthdayTools(ctx);
    expect(await runTool(tools, "listar_aniversarios")).toEqual({
      aniversarios: [
        { id: "1", titulo: "João", mes: 5, dia: 17, data: "17/05", quando: "17 de maio" },
        { id: "2", titulo: "João", mes: 6, dia: 17, data: "17/06", quando: "17 de junho" },
      ],
    });
    expect(await runTool(tools, "listar_aniversarios", { mes: 6 })).toMatchObject({
      aniversarios: [{ id: "2" }],
    });
    expect(ctx.actions[0]?.summary).toBe("Listou 2 aniversários");
  });

  test("adicionar_aniversario creates and reports failure", async () => {
    const create = spy(BirthdayService, "create").mockResolvedValue([row]);
    const ctx = makeContext();
    const tools = birthdayTools(ctx);
    expect(await runTool(tools, "adicionar_aniversario", { nome: "João", dia: 17, mes: 5 })).toMatchObject({
      aniversario: { id: "1" },
    });
    expect(create).toHaveBeenCalledWith({ title: "João", month: 5, day: 17 });
    expect(ctx.actions[0]?.summary).toBe("Cadastrou o aniversário de João");
    create.mockResolvedValue([]);
    expect(await runTool(tools, "adicionar_aniversario", { nome: "X", dia: 1, mes: 1 })).toHaveProperty("error");
  });

  test("editar_aniversario updates and reports a missing id", async () => {
    const update = spy(BirthdayService, "update").mockResolvedValue(row);
    const ctx = makeContext();
    const tools = birthdayTools(ctx);
    expect(await runTool(tools, "editar_aniversario", { id: "1", nome: "João", dia: 17, mes: 5 })).toMatchObject({
      aniversario: { id: "1" },
    });
    expect(update).toHaveBeenCalledWith("1", { title: "João", month: 5, day: 17 });
    expect(ctx.actions[0]?.summary).toBe("Editou o aniversário de João");
    update.mockResolvedValue(undefined);
    expect(await runTool(tools, "editar_aniversario", { id: "1", nome: "X", dia: 1, mes: 1 })).toHaveProperty("error");
  });

  test("remover_aniversario deletes and reports a missing id", async () => {
    const remove = spy(BirthdayService, "remove").mockResolvedValue(row);
    const ctx = makeContext();
    const tools = birthdayTools(ctx);
    expect(await runTool(tools, "remover_aniversario", { id: "1" })).toEqual({ removido: "1" });
    expect(ctx.actions[0]?.summary).toBe("Removeu o aniversário 1");
    remove.mockResolvedValue(undefined);
    expect(await runTool(tools, "remover_aniversario", { id: "1" })).toHaveProperty("error");
  });
});
