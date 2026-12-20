import React from "react";

import { Button } from "@public/components/Button";
import { DatePicker } from "@public/components/DatePicker";
import { IconButton } from "@public/components/IconButton";
import { Input } from "@public/components/Input";
import { Modal } from "@public/components/Modal";
import { Select } from "@public/components/Select";
import { Switch } from "@public/components/Switch";

import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, mock, setSystemTime, test } from "bun:test";

afterEach(() => {
  cleanup();
  setSystemTime();
});

describe("Button", () => {
  test("variants, loading, click", () => {
    const onClick = mock();
    const { rerender } = render(<Button onClick={onClick}>Go</Button>);
    fireEvent.click(screen.getByText("Go"));
    expect(onClick).toHaveBeenCalled();
    rerender(<Button variant="secondary" isLoading>Go</Button>);
    expect(screen.getByRole("button").hasAttribute("disabled")).toBe(true);
    expect(document.querySelector(".animate-spin")).not.toBeNull();
  });
});

test("IconButton default and custom class", () => {
  const { rerender } = render(<IconButton aria-label="a" />);
  expect(screen.getByLabelText("a").className).toContain("hover:bg-gray-700");
  rerender(<IconButton aria-label="a" className="x" />);
  expect(screen.getByLabelText("a").className).toContain("x");
});

test("Input with and without label", () => {
  const { rerender } = render(<Input id="i" label="Lbl" />);
  expect(screen.getByLabelText("Lbl")).toBeTruthy();
  rerender(<Input id="i" />);
  expect(screen.queryByText("Lbl")).toBeNull();
});

describe("Select", () => {
  const options = [{ label: "A", value: "a" }, { label: "B", value: "b" }, { label: "C", value: "c" }];

  test("placeholder, label, choosing an option and the hidden form value", () => {
    const onChange = mock();
    render(
      <form>
        <Select id="s" label="Lbl" placeholder="Pick" options={options} onChange={onChange} />
      </form>,
    );
    const trigger = screen.getByLabelText("Lbl");
    expect(trigger.textContent).toBe("Pick");
    expect(screen.queryByRole("listbox")).toBeNull();
    fireEvent.click(trigger);
    expect(screen.getAllByRole("option").map((o) => o.textContent)).toEqual(["A", "B", "C"]);
    fireEvent.click(screen.getByText("B"));
    expect(onChange).toHaveBeenCalledWith("b");
    expect(trigger.textContent).toBe("B"); // uncontrolled: keeps its own value
    expect(screen.queryByRole("listbox")).toBeNull();
    expect(new FormData(document.querySelector("form")!).get("s")).toBe("b");
  });

  test("controlled value, default value, no label and disabled", () => {
    const { rerender } = render(<Select id="s" options={options} value="c" />);
    expect(screen.getByRole("combobox").textContent).toBe("C");
    rerender(<Select id="s" options={options} value="a" />);
    expect(screen.getByRole("combobox").textContent).toBe("A");
    rerender(<Select id="s" options={options} defaultValue="b" disabled />);
    expect(screen.queryByText("Lbl")).toBeNull();
    fireEvent.click(screen.getByRole("combobox"));
    expect(screen.queryByRole("listbox")).toBeNull();
  });

  test("keyboard: arrows move, Enter picks, Escape closes without closing a modal", () => {
    const onChange = mock();
    const onModalKey = mock();
    render(
      <div onKeyDown={onModalKey}>
        <Select id="s" options={options} defaultValue="a" onChange={onChange} />
      </div>,
    );
    const trigger = screen.getByRole("combobox");
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    expect(screen.getByRole("listbox")).toBeTruthy();
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    fireEvent.keyDown(trigger, { key: "Enter" });
    expect(onChange).toHaveBeenCalledWith("b");
    fireEvent.keyDown(trigger, { key: "ArrowUp" });
    fireEvent.keyDown(trigger, { key: "ArrowUp" });
    fireEvent.keyDown(trigger, { key: "ArrowUp" }); // wraps around
    fireEvent.keyDown(trigger, { key: " " });
    expect(onChange).toHaveBeenLastCalledWith("c"); // open on B, up to A, up again wraps to C
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    onModalKey.mockClear();
    fireEvent.keyDown(trigger, { key: "Escape" });
    expect(screen.queryByRole("listbox")).toBeNull();
    expect(onModalKey).not.toHaveBeenCalled();
    fireEvent.keyDown(trigger, { key: "Escape" }); // closed: the key goes on to the modal
    expect(onModalKey).toHaveBeenCalled();
  });

  test("closes on an outside click, on scroll, and toggles from the trigger; hover moves the highlight", () => {
    render(<Select id="s" options={options} />);
    const trigger = screen.getByRole("combobox");
    fireEvent.click(trigger);
    fireEvent.mouseEnter(screen.getByText("C"));
    fireEvent.pointerDown(screen.getByRole("listbox")); // inside: stays open
    expect(screen.getByRole("listbox")).toBeTruthy();
    fireEvent.pointerDown(document.body);
    expect(screen.queryByRole("listbox")).toBeNull();
    fireEvent.click(trigger);
    fireEvent.click(trigger);
    expect(screen.queryByRole("listbox")).toBeNull();
    fireEvent.click(trigger);
    fireEvent.scroll(screen.getByRole("listbox")); // scrolling the list itself keeps it open
    expect(screen.getByRole("listbox")).toBeTruthy();
    fireEvent.scroll(document.body);
    expect(screen.queryByRole("listbox")).toBeNull();
    fireEvent.click(trigger);
    fireEvent(window, new Event("resize"));
    expect(screen.queryByRole("listbox")).toBeNull();
  });
});

describe("DatePicker", () => {
  test("shows dd/mm/yyyy, picks a day, moves between months and has a Hoje shortcut", () => {
    setSystemTime(new Date("2026-12-20T12:00:00"));
    const onChange = mock();
    render(
      <form>
        <DatePicker id="d" label="Dia" value="2026-12-12" onChange={onChange} />
      </form>,
    );
    const trigger = screen.getByLabelText("Dia");
    expect(trigger.textContent).toBe("12/12/2026");
    expect(new FormData(document.querySelector("form")!).get("d")).toBe("2026-12-12");
    fireEvent.click(trigger);
    expect(screen.getByText("Dezembro 2026")).toBeTruthy();
    expect(screen.getByLabelText("12/12/2026").getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(screen.getByLabelText("05/12/2026"));
    expect(onChange).toHaveBeenLastCalledWith("2026-12-05");
    expect(screen.queryByRole("dialog")).toBeNull();

    fireEvent.click(trigger);
    fireEvent.click(screen.getByLabelText("Próximo mês"));
    fireEvent.click(screen.getByLabelText("Próximo mês")); // Dec -> Jan -> Feb: the year rolls over
    expect(screen.getByText("Fevereiro 2027")).toBeTruthy();
    expect(screen.getAllByRole("button", { pressed: false }).some((b) => b.getAttribute("aria-label") === "28/02/2027")).toBe(true);
    fireEvent.click(screen.getByLabelText("Mês anterior"));
    fireEvent.click(screen.getByLabelText("Mês anterior"));
    fireEvent.click(screen.getByLabelText("Mês anterior"));
    expect(screen.getByText("Novembro 2026")).toBeTruthy();
    fireEvent.click(screen.getByText("Hoje"));
    expect(onChange).toHaveBeenLastCalledWith("2026-12-20");
  });

  test("closes on Escape (without reaching a modal), outside click, scroll and resize; can be disabled", () => {
    const onModalKey = mock();
    const { rerender } = render(
      <div onKeyDown={onModalKey}>
        <DatePicker value="2026-12-12" onChange={() => {}} />
      </div>,
    );
    const trigger = screen.getByRole("button");
    fireEvent.click(trigger);
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(onModalKey).not.toHaveBeenCalled();
    fireEvent.keyDown(trigger, { key: "Escape" }); // closed: the key goes on to the modal
    expect(onModalKey).toHaveBeenCalled();
    fireEvent.click(trigger);
    fireEvent.pointerDown(screen.getByRole("dialog")); // inside: stays open
    expect(screen.getByRole("dialog")).toBeTruthy();
    fireEvent.pointerDown(document.body);
    expect(screen.queryByRole("dialog")).toBeNull();
    fireEvent.click(trigger);
    fireEvent.click(trigger); // toggles shut
    expect(screen.queryByRole("dialog")).toBeNull();
    fireEvent.click(trigger);
    fireEvent.scroll(screen.getByRole("dialog")); // scrolling the panel itself keeps it open
    expect(screen.getByRole("dialog")).toBeTruthy();
    fireEvent.scroll(document.body);
    expect(screen.queryByRole("dialog")).toBeNull();
    fireEvent.click(trigger);
    fireEvent(window, new Event("resize"));
    expect(screen.queryByRole("dialog")).toBeNull();
    rerender(<DatePicker value="2026-12-12" onChange={() => {}} disabled />);
    fireEvent.click(screen.getByRole("button"));
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});

test("Switch toggles and respects label/disabled", () => {
  const onChange = mock();
  const { rerender } = render(<Switch checked={false} onChange={onChange} label="L" />);
  fireEvent.click(screen.getByRole("switch"));
  expect(onChange).toHaveBeenCalledWith(true);
  rerender(<Switch checked disabled onChange={onChange} />);
  expect(screen.getByRole("switch").getAttribute("aria-checked")).toBe("true");
  expect(screen.queryByText("L")).toBeNull();
});

test("Modal closes on Escape and is inert while closed", () => {
  const onClose = mock();
  const { rerender } = render(
    <Modal isOpen onClose={onClose} title="T">body</Modal>,
  );
  expect(screen.getByRole("dialog", { name: "T" })).toBeTruthy();
  fireEvent.keyDown(window, { key: "Escape" });
  expect(onClose).toHaveBeenCalledTimes(1);
  rerender(<Modal isOpen={false} onClose={onClose} title="T">body</Modal>);
  expect(document.querySelector("[inert]")).toBeTruthy();
});

test("Modal portals after mount and closes on backdrop only", () => {
  const onClose = mock();
  const { rerender } = render(
    <Modal isOpen onClose={onClose} title="T">body</Modal>,
  );
  expect(screen.getByText("body")).toBeTruthy();
  fireEvent.click(screen.getByText("body"));
  expect(onClose).not.toHaveBeenCalled();
  fireEvent.click(screen.getByText("T").parentElement!.parentElement!);
  expect(onClose).toHaveBeenCalledTimes(1);
  rerender(<Modal isOpen={false} onClose={onClose} title="T">body</Modal>);
  act(() => {});
});
