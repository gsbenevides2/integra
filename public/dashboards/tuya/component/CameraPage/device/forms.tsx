import React, { useEffect, useState } from "react";

import { Button } from "@public/components/Button";
import { useConfirm } from "@public/components/ConfirmContext";
import { Input } from "@public/components/Input";
import { Select } from "@public/components/Select";
import { Slider } from "@public/components/Slider";
import { Switch } from "@public/components/Switch";
import { useToast } from "@public/components/Toast";

import { ArrowDownTrayIcon, PlayIcon } from "@heroicons/react/24/outline";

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
  dayNight: "Modo dia/noite",
  flip: "Imagem invertida",
  mirror: "Imagem espelhada",
  brightness: "Brilho",
  contrast: "Contraste",
  saturation: "Saturação",
  motionDetection: "Detecção de movimento",
  motionLevel: "Sensibilidade",
  recordMode: "Gravação no cartão",
};

const shown = (key: keyof Settings, value: Settings[keyof Settings]) => {
  if (key === "dayNight") return DAY_NIGHT_LABELS[value as DayNight];
  if (key === "recordMode") return RECORD_LABELS[value as RecordMode];
  if (typeof value === "boolean") return value ? "ligado" : "desligado";
  return String(value);
};

const fromDescription = ({ image, motion, record }: CameraDescription): Settings => ({
  dayNight: image?.dayNight ?? undefined,
  flip: image?.flip ?? false,
  mirror: image?.mirror ?? false,
  brightness: image?.brightness ?? 50,
  contrast: image?.contrast ?? 50,
  saturation: image?.saturation ?? 50,
  motionDetection: motion?.enabled ?? false,
  motionLevel: motion?.level ?? 3,
  recordMode: record?.mode ?? undefined,
});

/**
 * Image, motion and SD recording settings as controls that write on change
 * (these are all reversible): the value moves right away, a failure puts it
 * back, and the toast offers to undo.
 */
export function useCameraSettings(camera: Camera, description: CameraDescription) {
  const [values, setValues] = useState(() => fromDescription(description));
  const { showToast } = useToast();

  useEffect(() => setValues(fromDescription(description)), [description]);

  const write = async <K extends keyof Settings>(key: K, value: Settings[K], previous: Settings[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    const { data, error } = await devices(camera.id).settings.post({ [key]: value });
    if (error || data.skipped.length) {
      setValues((v) => ({ ...v, [key]: previous }));
      showToast(error ? errorMessage(error, "Falha ao gravar na câmera") : `${SETTING_LABELS[key]}: sem suporte nesta câmera`, "error");
      return false;
    }
    return true;
  };

  const change = async <K extends keyof Settings>(key: K, value: Settings[K]) => {
    const previous = values[key];
    if (value === previous || !(await write(key, value, previous))) return;
    showToast(
      `${SETTING_LABELS[key]}: ${shown(key, value)}`,
      "success",
      // a mode the app set (no known value) cannot be put back
      previous === undefined ? undefined : { label: "Desfazer", onClick: () => write(key, previous, value) },
    );
  };

  return { values, change };
}

type Controls = ReturnType<typeof useCameraSettings>;

export function ImageMotionControls({ description, settings }: { description: CameraDescription; settings: Controls }) {
  const { image, motion } = description;
  const { values, change } = settings;
  const slider = (key: "brightness" | "contrast" | "saturation", label: string) => (
    <Slider label={label} value={values[key]} formatValue={String} onCommit={(v) => change(key, v)} />
  );
  return (
    <div className="flex flex-col gap-3">
      {image && (
        <>
          <Select
            id="camera-daynight"
            label="Modo dia/noite"
            placeholder={image.label}
            options={Object.entries(DAY_NIGHT_LABELS).map(([value, label]) => ({ value, label }))}
            value={values.dayNight ?? ""}
            onChange={(e) => change("dayNight", e.target.value as DayNight)}
          />
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            <Switch label="Invertida" checked={values.flip} onChange={(v) => change("flip", v)} />
            <Switch label="Espelhada" checked={values.mirror} onChange={(v) => change("mirror", v)} />
          </div>
          {slider("brightness", "Brilho")}
          {slider("contrast", "Contraste")}
          {slider("saturation", "Saturação")}
        </>
      )}
      {motion && (
        <>
          <Switch label="Detecção de movimento na câmera" checked={values.motionDetection} onChange={(v) => change("motionDetection", v)} />
          <Slider
            label="Sensibilidade"
            min={1}
            max={6}
            value={values.motionLevel}
            disabled={!values.motionDetection}
            formatValue={(v) => `${v} de 6`}
            onCommit={(v) => change("motionLevel", v)}
          />
        </>
      )}
    </div>
  );
}

export function RecordModeSelect({ description, settings }: { description: CameraDescription; settings: Controls }) {
  if (!description.record) return null;
  return (
    <Select
      id="camera-record"
      label="Gravação no cartão"
      placeholder={description.record.label}
      options={Object.entries(RECORD_LABELS).map(([value, label]) => ({ value, label }))}
      value={settings.values.recordMode ?? ""}
      onChange={(e) => settings.change("recordMode", e.target.value as RecordMode)}
    />
  );
}

interface Recording {
  begin: string;
  end: string;
  size: number;
  file: string;
}

const downloadUrl = (camera: Camera, r: Recording) =>
  `/api/cameras/devices/${camera.id}/recordings/download?file=${encodeURIComponent(r.file)}`;

/**
 * The SD card's recordings for a day. Each one can be watched or saved: the
 * server pulls the file from the camera (about as long as it was recorded
 * for, at worst) and converts it to MP4.
 */
export function RecordingsList({ camera }: { camera: Camera }) {
  const [date, setDate] = useState(() => new Date().toLocaleDateString("sv-SE"));
  const [list, setList] = useState<Recording[]>();
  const [loading, setLoading] = useState(false);
  const [playing, setPlaying] = useState<Recording>();
  const { showToast } = useToast();

  const load = async () => {
    setLoading(true);
    setPlaying(undefined);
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
      {playing && (
        <div className="flex animate-fade-up flex-col gap-1">
          <video
            key={playing.file}
            src={downloadUrl(camera, playing)}
            aria-label={`Gravação ${playing.begin.slice(11)}`}
            controls
            autoPlay
            playsInline
            className="aspect-video w-full rounded-lg bg-gray-900"
          />
          <p className="text-xs text-mist-400">
            {playing.begin.slice(11)} – {playing.end.slice(11)} · baixando da câmera, pode levar alguns segundos para começar
          </p>
        </div>
      )}
      {list && list.length === 0 && <p className="
        animate-fade-in text-sm text-mist-400
      ">Nenhuma gravação neste dia.</p>}
      {list && list.length > 0 && (
        <div className="flex animate-fade-up flex-col gap-2">
          <p className="text-xs text-mist-400">
            {list.length} arquivos, {(list.reduce((sum, r) => sum + r.size, 0) / 1024 / 1024).toFixed(1)} GB
          </p>
          <ul className="max-h-[50vh] overflow-auto text-sm">
            {list.map((r) => (
              <li
                key={r.begin}
                className={`
                  flex items-center gap-2 border-b border-gray-700 py-1
                  ${playing?.file === r.file ? "text-mist-200" : ""}
                `}
              >
                <button type="button" onClick={() => setPlaying(r)} className="
                  flex flex-1 cursor-pointer items-center gap-2 text-left
                  hover:text-mist-200
                ">
                  <PlayIcon className="size-4 shrink-0" />
                  {r.begin.slice(11)} – {r.end.slice(11)}
                </button>
                <span className="text-mist-400">{(r.size / 1024).toFixed(0)} MB</span>
                <a
                  href={downloadUrl(camera, r)}
                  download
                  aria-label={`Baixar ${r.begin.slice(11)}`}
                  className="
                    rounded-sm p-1 text-mist-400
                    hover:bg-gray-700 hover:text-mist-200
                  "
                >
                  <ArrowDownTrayIcon className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
