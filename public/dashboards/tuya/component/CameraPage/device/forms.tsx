import React, { useState } from "react";

import { Button } from "@public/components/Button";
import { useConfirm } from "@public/components/ConfirmContext";
import { Input } from "@public/components/Input";
import { Select } from "@public/components/Select";
import { Switch } from "@public/components/Switch";
import { useToast } from "@public/components/Toast";

import { getCamerasEdenClient } from "./client";
import { type CameraDescription, DAY_NIGHT_LABELS, type DayNight, RECORD_LABELS, type RecordMode } from "./describe";

export interface Camera {
  id: string;
  name: string;
  username: string;
  passwordHashed: boolean;
}

export const errorMessage = (error: { value: unknown }, fallback: string) =>
  (error.value as { error?: string } | undefined)?.error ?? fallback;

const devices = (id: string) => getCamerasEdenClient().api.cameras.devices({ id });

/** Edits the DVRIP user/password; an empty password keeps the stored one. */
export function CredentialsForm({ camera, onClose }: { camera: Camera; onClose: (saved: boolean) => void }) {
  const [username, setUsername] = useState(camera.username);
  const [password, setPassword] = useState("");
  const [passwordHashed, setPasswordHashed] = useState(camera.passwordHashed);
  const { showToast } = useToast();

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    const { error } = await devices(camera.id).put({ username, passwordHashed, ...(password ? { password } : {}) });
    if (error) return showToast("Falha ao salvar as credenciais", "error");
    onClose(true);
  };

  return (
    <form onSubmit={save} className="flex flex-col gap-3">
      <Input id="camera-user" label="Usuário" value={username} onChange={(e) => setUsername(e.target.value)} required />
      <Input
        id="camera-password"
        label="Senha (vazio mantém a atual)"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <Switch label="Senha já está em hash (8 caracteres)" checked={passwordHashed} onChange={setPasswordHashed} />
      <Button type="submit">Salvar</Button>
    </form>
  );
}

const DEFAULT_NTP = "a.st1.ntp.br";

export function NetworkSettingsForm({ camera, onClose }: { camera: Camera; onClose: (saved: boolean) => void }) {
  const [disableUpnp, setDisableUpnp] = useState(true);
  const [disableCloud, setDisableCloud] = useState(true);
  const [ntpServer, setNtpServer] = useState(DEFAULT_NTP);
  const { showToast } = useToast();
  const confirm = useConfirm();

  const apply = async (event: React.FormEvent) => {
    event.preventDefault();
    const changes = [
      disableUpnp && "desligar o UPnP",
      disableCloud && "desligar a nuvem/P2P (o app iCSee perde o acesso remoto)",
      ntpServer && `usar ${ntpServer} como servidor NTP`,
    ].filter(Boolean);
    if (changes.length === 0) return onClose(false);
    if (!(await confirm({ title: "Gravar na câmera", message: `Na câmera "${camera.name}": ${changes.join("; ")}. Continuar?` }))) return;
    const { data, error } = await devices(camera.id)["network-settings"].post({
      disableUpnp,
      disableCloud,
      ...(ntpServer ? { ntpServer } : {}),
    });
    if (error) return showToast(errorMessage(error, "Falha ao gravar na câmera"), "error");
    const skipped = data.skipped.length ? ` (sem suporte: ${data.skipped.join(", ")})` : "";
    showToast(`Ajustes gravados${skipped}`, "success");
    onClose(true);
  };

  return (
    <form onSubmit={apply} className="flex flex-col gap-3">
      <Switch label="Desligar UPnP" checked={disableUpnp} onChange={setDisableUpnp} />
      <Switch label="Desligar nuvem/P2P" checked={disableCloud} onChange={setDisableCloud} />
      <Input id="camera-ntp" label="Servidor NTP (vazio não altera)" value={ntpServer} onChange={(e) => setNtpServer(e.target.value.trim())} />
      <Button type="submit">Aplicar</Button>
    </form>
  );
}

type Settings = {
  dayNight?: DayNight;
  flip: boolean;
  mirror: boolean;
  brightness: number;
  contrast: number;
  saturation: number;
  motionDetection: boolean;
  motionLevel: number;
  recordMode?: RecordMode;
};

const SETTING_LABELS: Record<keyof Settings, string> = {
  dayNight: "modo dia/noite",
  flip: "imagem invertida",
  mirror: "imagem espelhada",
  brightness: "brilho",
  contrast: "contraste",
  saturation: "saturação",
  motionDetection: "detecção de movimento",
  motionLevel: "sensibilidade",
  recordMode: "gravação no cartão",
};

const shown = (key: keyof Settings, value: Settings[keyof Settings]) => {
  if (key === "dayNight") return DAY_NIGHT_LABELS[value as DayNight];
  if (key === "recordMode") return RECORD_LABELS[value as RecordMode];
  if (typeof value === "boolean") return value ? "sim" : "não";
  return String(value);
};

/** Image, motion detection and SD recording; only what changed is written, after a confirmation. */
export function CameraSettingsForm({
  camera,
  description,
  onClose,
}: {
  camera: Camera;
  description: CameraDescription;
  onClose: (saved: boolean) => void;
}) {
  const { image, motion, record } = description;
  const initial: Settings = {
    dayNight: image?.dayNight ?? undefined,
    flip: image?.flip ?? false,
    mirror: image?.mirror ?? false,
    brightness: image?.brightness ?? 50,
    contrast: image?.contrast ?? 50,
    saturation: image?.saturation ?? 50,
    motionDetection: motion?.enabled ?? false,
    motionLevel: motion?.level ?? 3,
    recordMode: record?.mode ?? undefined,
  };
  const [form, setForm] = useState(initial);
  const set = (patch: Partial<Settings>) => setForm((f) => ({ ...f, ...patch }));
  const { showToast } = useToast();
  const confirm = useConfirm();

  const apply = async (event: React.FormEvent) => {
    event.preventDefault();
    const changed = (Object.keys(form) as (keyof Settings)[]).filter((k) => form[k] !== undefined && form[k] !== initial[k]);
    if (changed.length === 0) return onClose(false);
    const message = changed.map((k) => `${SETTING_LABELS[k]}: ${shown(k, form[k])}`).join("; ");
    if (!(await confirm({ title: "Gravar na câmera", message: `Na câmera "${camera.name}": ${message}. Continuar?` }))) return;
    const body = Object.fromEntries(changed.map((k) => [k, form[k]]));
    const { data, error } = await devices(camera.id).settings.post(body);
    if (error) return showToast(errorMessage(error, "Falha ao gravar na câmera"), "error");
    const skipped = data.skipped.length ? ` (sem suporte: ${data.skipped.join(", ")})` : "";
    showToast(`Ajustes gravados${skipped}`, "success");
    onClose(true);
  };

  const number = (key: "brightness" | "contrast" | "saturation" | "motionLevel", label: string, min: number, max: number) => (
    <Input
      id={`camera-${key}`}
      label={label}
      type="number"
      min={min}
      max={max}
      value={form[key]}
      onChange={(e) => set({ [key]: Number(e.target.value) })}
    />
  );

  return (
    <form onSubmit={apply} className="flex flex-col gap-3">
      {image && (
        <>
          <Select
            id="camera-daynight"
            label="Modo dia/noite"
            placeholder={image.label}
            options={Object.entries(DAY_NIGHT_LABELS).map(([value, label]) => ({ value, label }))}
            value={form.dayNight ?? ""}
            onChange={(e) => set({ dayNight: e.target.value as DayNight })}
          />
          <Switch label="Imagem invertida (de cabeça para baixo)" checked={form.flip} onChange={(flip) => set({ flip })} />
          <Switch label="Imagem espelhada" checked={form.mirror} onChange={(mirror) => set({ mirror })} />
          {number("brightness", "Brilho (0 a 100)", 0, 100)}
          {number("contrast", "Contraste (0 a 100)", 0, 100)}
          {number("saturation", "Saturação (0 a 100)", 0, 100)}
        </>
      )}
      {motion && (
        <>
          <Switch
            label="Detecção de movimento na câmera"
            checked={form.motionDetection}
            onChange={(motionDetection) => set({ motionDetection })}
          />
          {number("motionLevel", "Sensibilidade (1 a 6)", 1, 6)}
        </>
      )}
      {record && (
        <Select
          id="camera-record"
          label="Gravação no cartão SD"
          placeholder={record.label}
          options={Object.entries(RECORD_LABELS).map(([value, label]) => ({ value, label }))}
          value={form.recordMode ?? ""}
          onChange={(e) => set({ recordMode: e.target.value as RecordMode })}
        />
      )}
      <Button type="submit">Aplicar</Button>
    </form>
  );
}

/** Recordings on the SD card for a chosen day. */
export function RecordingsList({ camera }: { camera: Camera }) {
  const [date, setDate] = useState(() => new Date().toLocaleDateString("sv-SE"));
  const [list, setList] = useState<{ begin: string; end: string; size: number }[]>();
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const load = async () => {
    setLoading(true);
    const { data, error } = await devices(camera.id).recordings.get({ query: { date } });
    setLoading(false);
    if (error) return showToast(errorMessage(error, "Falha ao listar as gravações"), "error");
    setList(data);
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-end gap-2">
        <Input id="camera-recordings-date" label="Dia" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <Button onClick={load} isLoading={loading}>
          Listar
        </Button>
      </div>
      {list && list.length === 0 && <p className="text-sm text-mist-400">Nenhuma gravação neste dia.</p>}
      {list && list.length > 0 && (
        <>
          <p className="text-xs text-mist-400">
            {list.length} arquivos, {(list.reduce((sum, r) => sum + r.size, 0) / 1024 / 1024).toFixed(1)} GB. Para assistir, use o histórico do
            Frigate (que grava as mesmas horas).
          </p>
          <ul className="max-h-[50vh] overflow-auto text-sm">
            {list.map((r) => (
              <li key={r.begin} className="
                flex justify-between border-b border-gray-700 py-1
              ">
                <span>
                  {r.begin.slice(11)} – {r.end.slice(11)}
                </span>
                <span className="text-mist-400">{(r.size / 1024).toFixed(0)} MB</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
