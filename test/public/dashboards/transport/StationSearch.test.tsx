import React from "react";

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, mock, test } from "bun:test";

const { StationSearch, suggest } = await import("@public/dashboards/transport/StationSearch");

const stations = [
  { name: "Paulista", lines: [4] },
  { name: "Brigadeiro", lines: [2] },
  { name: "São Paulo-Morumbi", lines: [4] },
  { name: "Luz", lines: [1, 4, 7] },
];

afterEach(cleanup);

describe("suggest", () => {
  test("name prefix first, then anywhere; accents and case ignored", () => {
    expect(suggest(stations, "paulo").map((s) => s.name)).toEqual(["São Paulo-Morumbi"]);
    expect(suggest(stations, "sao").map((s) => s.name)).toEqual(["São Paulo-Morumbi"]);
    expect(suggest(stations, "PAUL").map((s) => s.name)).toEqual(["Paulista", "São Paulo-Morumbi"]);
    expect(suggest(stations, "  ")).toEqual([]);
  });

  test("shows at most 8", () => {
    const many = Array.from({ length: 12 }, (_, i) => ({ name: `Vila ${i}`, lines: [1] }));
    expect(suggest(many, "vila")).toHaveLength(8);
  });
});

describe("StationSearch", () => {
  const setup = () => {
    const onPick = mock();
    render(<StationSearch stations={stations} color={() => "#fff"} onPick={onPick} />);
    return { onPick, field: screen.getByRole("combobox", { name: "Buscar estação" }) as HTMLInputElement };
  };

  test("lists matches with a dot per line and picks one on click", () => {
    const { onPick, field } = setup();
    fireEvent.change(field, { target: { value: "luz" } });
    const option = screen.getByRole("option", { name: "Luz" });
    expect(option.querySelectorAll("span.rounded-full")).toHaveLength(3);
    fireEvent.mouseDown(option);
    fireEvent.mouseEnter(option);
    fireEvent.click(option);
    expect(onPick).toHaveBeenCalledWith("Luz");
    expect(field.value).toBe("Luz");
    expect(screen.queryByRole("listbox")).toBeNull();
  });

  test("arrows move the highlight, Enter picks it, Escape closes", () => {
    const { onPick, field } = setup();
    fireEvent.change(field, { target: { value: "paul" } });
    fireEvent.keyDown(field, { key: "ArrowDown" });
    expect(screen.getByRole("option", { name: "São Paulo-Morumbi" }).getAttribute("aria-selected")).toBe("true");
    fireEvent.keyDown(field, { key: "ArrowUp" });
    fireEvent.keyDown(field, { key: "Enter" });
    expect(onPick).toHaveBeenCalledWith("Paulista");
    fireEvent.focus(field);
    fireEvent.keyDown(field, { key: "Escape" });
    expect(screen.queryByRole("listbox")).toBeNull();
  });

  test("says when nothing matches; Enter then does nothing", () => {
    const { onPick, field } = setup();
    fireEvent.change(field, { target: { value: "xyz" } });
    screen.getByText("Nenhuma estação encontrada");
    fireEvent.keyDown(field, { key: "ArrowDown" });
    fireEvent.keyDown(field, { key: "Enter" });
    fireEvent.blur(field);
    expect(onPick).not.toHaveBeenCalled();
    expect(screen.queryByRole("listbox")).toBeNull();
  });
});
