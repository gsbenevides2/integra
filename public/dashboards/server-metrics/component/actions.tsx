import React, { createContext, type FormEvent, type ReactNode, useContext, useState } from "react";

import { Button } from "@public/components/Button";
import { Input } from "@public/components/Input";
import { Modal } from "@public/components/Modal";
import { Select } from "@public/components/Select";
import { Switch } from "@public/components/Switch";
import { useToast } from "@public/components/Toast";

import { post } from "../api";

export interface Field {
  name: string;
  label: string;
  type?: "text" | "password" | "boolean" | "select";
  options?: [value: string, label: string][];
  value?: string | boolean;
}

export interface ActionSpec {
  action: string;
  title: string;
  /** What the action is about to do, in words. */
  warning?: string;
  args?: Record<string, string | boolean>;
  fields?: Field[];
  /** Argument that has to be typed again before a destructive action. */
  confirm?: string;
  onDone?: () => void;
}

const ActionContext = createContext<(spec: ActionSpec) => void>(() => {});

export const useAction = () => useContext(ActionContext);

function ActionForm({ spec, close }: { spec: ActionSpec; close: () => void }) {
  const { showToast } = useToast();
  const [values, setValues] = useState<Record<string, string | boolean>>(() =>
    Object.fromEntries((spec.fields ?? []).map((f) => [f.name, f.value ?? (f.type === "boolean" ? false : "")])),
  );
  const [typed, setTyped] = useState("");
  const [sending, setSending] = useState(false);
  const set = (name: string, value: string | boolean) => setValues((v) => ({ ...v, [name]: value }));
  const all = { ...spec.args, ...values };
  const expected = spec.confirm ? String(all[spec.confirm] ?? "") : "";

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setSending(true);
    // an empty field means "leave as it is"
    const args = Object.fromEntries(Object.entries(all).filter(([, v]) => v !== ""));
    try {
      await post(`/actions/${spec.action}`, { args, ...(spec.confirm ? { confirm: typed } : {}) });
      showToast("Feito", "success");
      spec.onDone?.();
      close();
    } catch (failure) {
      showToast((failure as Error).message, "error");
      setSending(false);
    }
  };

  return (
    <form onSubmit={submit} className="
      flex max-h-[70dvh] flex-col gap-3 overflow-y-auto
    ">
      {spec.warning && <p className="text-sm text-orange-300">{spec.warning}</p>}
      {spec.fields?.map((field) =>
        field.type === "boolean" ? (
          <Switch key={field.name} label={field.label} checked={Boolean(values[field.name])} onChange={(v) => set(field.name, v)} />
        ) : field.type === "select" ? (
          <Select
            key={field.name}
            id={field.name}
            label={field.label}
            value={String(values[field.name])}
            onChange={(v) => set(field.name, v)}
            options={field.options!.map(([value, label]) => ({ value, label }))}
          />
        ) : (
          <Input
            key={field.name}
            id={field.name}
            label={field.label}
            type={field.type ?? "text"}
            autoComplete={field.type === "password" ? "new-password" : "off"}
            value={String(values[field.name])}
            onChange={(e) => set(field.name, e.target.value)}
          />
        ),
      )}
      {spec.confirm && (
        <Input
          id="confirm"
          label={`Digite "${expected}" para confirmar`}
          autoComplete="off"
          value={typed}
          onChange={(e) => setTyped(e.target.value)}
        />
      )}
      <div className="flex justify-end gap-2">
        <Button type="button" variant="secondary" onClick={close}>Cancelar</Button>
        <Button type="submit" isLoading={sending} disabled={Boolean(spec.confirm) && (!expected || typed !== expected)}>
          Executar
        </Button>
      </div>
    </form>
  );
}

export function ActionProvider({ children }: { children: ReactNode }) {
  const [spec, setSpec] = useState<ActionSpec | null>(null);
  const [turn, setTurn] = useState(0);
  const close = () => setSpec(null);
  return (
    <ActionContext.Provider
      value={(next) => {
        setTurn((n) => n + 1);
        setSpec(next);
      }}
    >
      {children}
      <Modal isOpen={Boolean(spec)} onClose={close} title={spec?.title ?? ""}>
        {spec && <ActionForm key={turn} spec={spec} close={close} />}
      </Modal>
    </ActionContext.Provider>
  );
}

export function ActionButton({ spec, children }: { spec: ActionSpec; children: ReactNode }) {
  const ask = useAction();
  return (
    <Button type="button" variant="secondary" className="border border-mist-600" onClick={() => ask(spec)}>
      {children}
    </Button>
  );
}
