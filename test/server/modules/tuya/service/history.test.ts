import { afterAll, beforeAll, beforeEach, expect, test } from "bun:test";

import { setTuyaEnv } from "../../../../helpers/tuya-cloud";
import { createTuyaDb } from "../../../../helpers/tuya-db";

const { fakeDbCalls, installFakeDb, resetFakeDb } = createTuyaDb();

let restoreEnv: () => void;
let restoreDb: () => void;
let HistoryService: typeof import("@server/modules/tuya/service/history").HistoryService;

beforeAll(async () => {
  restoreEnv = setTuyaEnv();
  restoreDb = await installFakeDb();
  ({ HistoryService } = await import("@server/modules/tuya/service/history"));
});
afterAll(() => {
  restoreDb();
  restoreEnv();
});
beforeEach(resetFakeDb);

test("pruneAll deletes readings, state history and monitoring checks", async () => {
  expect(new (HistoryService as never as new () => object)()).toBeDefined();
  await HistoryService.pruneAll();
  expect(fakeDbCalls.filter((c) => c.method === "delete")).toHaveLength(9);
});
