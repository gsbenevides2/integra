import { fireEvent } from "@testing-library/react";

/** Opens a custom `Select` and picks the option with this value. */
export function pick(trigger: HTMLElement, value: string) {
  fireEvent.click(trigger);
  const option = document.querySelector(`[role=option][data-value="${value}"]`);
  if (!option) throw new Error(`no option "${value}" in the open list`);
  fireEvent.click(option);
}
