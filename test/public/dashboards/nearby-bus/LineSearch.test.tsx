import React, { useState } from "react";

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, test } from "bun:test";

const { LineSearch, suggest } = await import("@public/dashboards/nearby-bus/LineSearch");

const line = (code: string, origin: string, destination: string) => ({ code, origin, destination });
const catalog = [
  line("287", "SANTO ANDRE (TERMINAL OESTE)", "DIADEMA (TERMINAL METROPOLITANO DIADEMA)"),
  line("128", "SAO PAULO", "DIADEMA (CENTRO)"),
  line("280", "MAUA", "SANTO ANDRÉ"),
  line("381", "RIBEIRAO PIRES (TERMINAL)", "SUZANO (BARUEL)"),
];

afterEach(cleanup);

describe("suggest", () => {
  test("code prefix, then code anywhere, then places; accents and case ignored", () => {
    expect(suggest(catalog, "28").map((l) => l.code)).toEqual(["280", "287", "128"]);
    expect(suggest(catalog, "santo andre").map((l) => l.code)).toEqual(["280", "287"]);
    expect(suggest(catalog, "  ")).toEqual([]);
    expect(suggest(catalog, "xyz")).toEqual([]);
  });

  test("shows at most 8", () => {
    const many = Array.from({ length: 12 }, (_, i) => line(`1${String(i).padStart(2, "0")}`, "A", "B"));
    expect(suggest(many, "1")).toHaveLength(8);
  });
});

function Harness({ list = catalog, shown = ["381"] }: { list?: typeof catalog; shown?: string[] }) {
  const [value, setValue] = useState("");
  const [picked, setPicked] = useState<string[]>([]);
  return (
    <>
      <LineSearch catalog={list} value={value} onChange={setValue} onPick={(c) => setPicked([...picked, c])} shown={shown} />
      <output>{picked.join(",")}</output>
    </>
  );
}

const field = () => screen.getByLabelText("Linha da EMTU");
const type = (v: string) => fireEvent.change(field(), { target: { value: v } });

describe("LineSearch", () => {
  test("lists matches with code, cities and terminals; clicking one picks it", () => {
    render(<Harness />);
    type("diadema");
    expect(field().getAttribute("aria-expanded")).toBe("true");
    const opt = screen.getByRole("option", { name: /287/ });
    expect(opt.textContent).toContain("Santo Andre ↔ Diadema");
    expect(opt.textContent).toContain("Terminal Oeste · Terminal Metropolitano Diadema");
    fireEvent.mouseDown(opt);
    fireEvent.click(opt);
    expect(screen.getByRole("status").textContent).toBe("287");
    expect(screen.queryByRole("listbox")).toBeNull();
  });

  test("arrows move the highlight (wrapping), Enter picks it, Escape closes", () => {
    render(<Harness />);
    type("28");
    const opts = () => screen.getAllByRole("option");
    expect(opts()[0]!.getAttribute("aria-selected")).toBe("true");
    fireEvent.keyDown(field(), { key: "ArrowDown" });
    expect(field().getAttribute("aria-activedescendant")).toBe(opts()[1]!.id);
    fireEvent.keyDown(field(), { key: "ArrowUp" });
    fireEvent.keyDown(field(), { key: "ArrowUp" });
    expect(opts()[2]!.getAttribute("aria-selected")).toBe("true"); // wrapped to the last
    fireEvent.mouseEnter(opts()[1]!);
    fireEvent.keyDown(field(), { key: "Enter" });
    expect(screen.getByRole("status").textContent).toBe("287");

    type("28");
    fireEvent.keyDown(field(), { key: "Escape" });
    expect(screen.queryByRole("listbox")).toBeNull();
    fireEvent.keyDown(field(), { key: "ArrowDown" }); // closed: nothing to move
    fireEvent.focus(field());
    screen.getByRole("listbox");
    fireEvent.blur(field());
    expect(screen.queryByRole("listbox")).toBeNull();
  });

  test("lines already shown are marked and cannot be picked", () => {
    render(<Harness />);
    type("381");
    const opt = screen.getByRole("option", { name: /381/ });
    expect(opt.getAttribute("aria-disabled")).toBe("true");
    screen.getByText("Na lista");
    fireEvent.click(opt);
    fireEvent.keyDown(field(), { key: "Enter" });
    expect(screen.getByRole("status").textContent).toBe("");
  });

  test("empty states: no match, and no catalog at all", () => {
    render(<Harness />);
    type("xyz");
    screen.getByText("Nenhuma linha encontrada");
    fireEvent.keyDown(field(), { key: "Enter" }); // nothing highlighted: the form submits instead
    cleanup();
    render(<Harness list={[]} />);
    type("28");
    screen.getByText("Sugestões indisponíveis: digite o número da linha");
  });
});
