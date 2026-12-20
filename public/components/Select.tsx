import React, { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { CheckIcon, ChevronUpDownIcon } from "@heroicons/react/24/outline";

interface Option {
  label: string;
  value: string;
}

interface Props {
  label?: string;
  options: Option[];
  placeholder?: string;
  id?: string;
  /** Controlled value; without it the select keeps its own, starting at `defaultValue`. */
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  className?: string;
  "aria-label"?: string;
}

/**
 * Custom listbox instead of the browser's native `<select>` (unstyleable popup).
 * Submits through a hidden input named `id`, so forms read it with FormData.
 * The list is portaled and fixed-positioned: modals and drawers clip overflow.
 */
export function Select({
  label,
  id,
  options,
  placeholder,
  value,
  defaultValue = "",
  onChange,
  disabled,
  className = "",
  "aria-label": ariaLabel,
}: Props) {
  const [own, setOwn] = useState(defaultValue);
  const current = value ?? own;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [box, setBox] = useState({ left: 0, top: 0, width: 0 });
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const listId = useId();
  const autoId = useId();
  const fieldId = id ?? autoId; // the label needs something to point at

  const selected = options.find((o) => o.value === current);

  const show = () => {
    const rect = button.current!.getBoundingClientRect();
    setBox({ left: rect.left, top: rect.bottom + 4, width: rect.width });
    setActive(Math.max(0, options.findIndex((o) => o.value === current)));
    setOpen(true);
  };
  const choose = (next: string) => {
    setOwn(next);
    onChange?.(next);
    setOpen(false);
    button.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    const away = (event: Event) => {
      const target = event.target as Node;
      if (!list.current?.contains(target) && !button.current?.contains(target)) setOpen(false);
    };
    const close = (event: Event) => {
      if (!list.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    window.addEventListener("resize", close);
    window.addEventListener("scroll", close, true);
    return () => {
      document.removeEventListener("pointerdown", away);
      window.removeEventListener("resize", close);
      window.removeEventListener("scroll", close, true);
    };
  }, [open]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape" && open) {
      event.stopPropagation(); // do not also close the modal that holds the select
      setOpen(false);
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) return show();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActive((i) => (i + step + options.length) % options.length);
    } else if ((event.key === "Enter" || event.key === " ") && open) {
      event.preventDefault();
      choose(options[active]!.value);
    }
  };

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label htmlFor={fieldId} className="text-xs text-mist-300">
          {label}
        </label>
      )}
      <input type="hidden" name={id} value={current} />
      <button
        ref={button}
        id={fieldId}
        type="button"
        role="combobox"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        disabled={disabled}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        className={`
          flex w-full cursor-pointer items-center justify-between gap-2
          rounded-md border border-mist-600 bg-gray-900 p-2 text-left outline-0
          transition-colors
          focus:border-mist-300
          disabled:cursor-not-allowed disabled:opacity-60
          ${open ? "border-mist-300" : ""}
          ${className}
        `}
      >
        <span data-select-value className={selected ? "truncate" : `
          truncate text-mist-400
        `}>
          {selected?.label ?? placeholder ?? ""}
        </span>
        <ChevronUpDownIcon className="size-4 shrink-0 text-mist-400" />
      </button>
      {open &&
        createPortal(
          <ul
            ref={list}
            id={listId}
            role="listbox"
            style={{ left: box.left, top: box.top, minWidth: box.width }}
            className="
              fixed z-70 max-h-60 overflow-auto rounded-md border
              border-mist-600 bg-gray-900 py-1 text-sm shadow-xl
            "
          >
            {options.map((option, index) => (
              <li
                key={option.value}
                role="option"
                data-value={option.value}
                aria-selected={option.value === current}
                onMouseEnter={() => setActive(index)}
                onClick={() => choose(option.value)}
                className={`
                  flex cursor-pointer items-center justify-between gap-3 px-3
                  py-1.5
                  ${index === active ? "bg-mist-900" : ""}
                `}
              >
                {option.label}
                {option.value === current && <CheckIcon className="
                  size-4 text-mist-300
                " />}
              </li>
            ))}
          </ul>,
          document.body,
        )}
    </div>
  );
}
