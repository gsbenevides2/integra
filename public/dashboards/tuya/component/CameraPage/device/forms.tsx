import React, { useCallback, useEffect, useState } from "react";

import { Button } from "@public/components/Button";
import { useConfirm } from "@public/components/ConfirmContext";
import { Input } from "@public/components/Input";
import { Select } from "@public/components/Select";
import { Slider } from "@public/components/Slider";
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
  const [busy, setBusy] = useState(false);
  const { showToast } = useToast();

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    const { error } = await devices(camera.id).put({ username, passwordHashed, ...(password ? { password } : {}) });
    setBusy(false);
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
      <Button type="submit" className="self-end px-5" isLoading={busy}>Salvar</Button>
    </form>
  );
}

const DEFAULT_NTP = "a.st1.ntp.br";

export function NetworkSettingsForm(
  { camera, d, onClose }: { camera: Camera; d: CameraDescription; onClose: (saved: boolean) => void },
) {
  // The switches show the camera's current state; only what the user flips is written.
  const [upnp, setUpnp] = useState(d.upnpEnabled);
  const [cloud, setCloud] = useState(d.cloudEnabled);
  const [onvifPassword, setOnvifPassword] = useState(d.onvifPasswordEnabled);
  const [ntpServer, setNtpServer] = useState(DEFAULT_NTP);
  const [busy, setBusy] = useState(false);
  const { showToast } = useToast();
  const confirm = useConfirm();

  const apply = async (event: React.FormEvent) => {
    event.preventDefault();
    const upnpChanged = upnp !== null && upnp !== d.upnpEnabled;
    const cloudChanged = cloud !== null && cloud !== d.cloudEnabled;
    const onvifPasswordChanged = onvifPassword !== null && onvifPassword !== d.onvifPasswordEnabled;
    const changes = [
      upnpChanged && `${upnp ? "ligar" : "desligar"} o UPnP`,
      cloudChanged &&
        (cloud
          ? "ligar a nuvem/P2P e os canais associados (heartbeat, push, armazenamento na nuvem)"
          : "desligar a nuvem/P2P (o app iCSee perde o acesso remoto) e os canais associados (heartbeat, push, armazenamento na nuvem)"),
      onvifPasswordChanged && (onvifPassword ? "exigir senha no ONVIF" : "não exigir senha no ONVIF (qualquer um na rede acessa)"),
      ntpServer && `usar ${ntpServer} como servidor NTP`,
    ].filter(Boolean);
    if (changes.length === 0) return onClose(false);
    if (!(await confirm({ title: "Gravar na câmera", message: `Na câmera "${camera.name}": ${changes.join("; ")}. Continuar?` }))) return;
    setBusy(true);
    const { data, error } = await devices(camera.id)["network-settings"].post({
      ...(upnpChanged ? { upnp } : {}),
      ...(cloudChanged ? { cloud } : {}),
      ...(onvifPasswordChanged ? { onvifPassword } : {}),
      ...(ntpServer ? { ntpServer } : {}),
    });
    setBusy(false);
    if (error) return showToast(errorMessage(error, "Falha ao gravar na câmera"), "error");
    const skipped = data.skipped.length ? ` (sem suporte: ${data.skipped.join(", ")})` : "";
    showToast(`Ajustes gravados${skipped}`, "success");
    onClose(true);
  };

  return (
    <form onSubmit={apply} className="flex flex-col gap-3">
      {upnp !== null && <Switch label="UPnP" checked={upnp} onChange={setUpnp} />}
      {cloud !== null && <Switch label="Nuvem/P2P (app iCSee)" checked={cloud} onChange={setCloud} />}
      {onvifPassword !== null && <Switch label="Exigir senha no ONVIF" checked={onvifPassword} onChange={setOnvifPassword} />}
      <Input id="camera-ntp" label="Servidor NTP (vazio não altera)" value={ntpServer} onChange={(e) => setNtpServer(e.target.value.trim())} />
      <Button type="submit" className="self-end px-5" isLoading={busy}>Aplicar</Button>
    </form>
  );
}

export interface CameraUserRow {
  Name: string;
  Group: string;
  Memo: string;
  Reserved: boolean;
  Sharable: boolean;
}

export interface CameraGroupRow {
  Name: string;
  Memo: string;
}

/**
 * The camera's own DVRIP users (separate from the Integra login in
 * Credenciais): list, create, remove and change passwords. Not exercised
 * against a real camera yet, so a warning is shown and nothing here updates
 * Integra's stored credentials.
 */
export function UsersForm({ camera }: { camera: Camera }) {
  const [users, setUsers] = useState<CameraUserRow[]>();
  const [groups, setGroups] = useState<CameraGroupRow[]>();
  const [loadError, setLoadError] = useState<string>();
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [group, setGroup] = useState("user");
  const [busy, setBusy] = useState(false);
  const { showToast } = useToast();
  const confirm = useConfirm();

  const load = useCallback(async () => {
    // sequential: the camera allows only one DVRIP session at a time
    const u = await devices(camera.id).users.get();
    const g = u.error ? { data: null, error: u.error } : await devices(camera.id).groups.get();
    if (u.error || g.error) return setLoadError(errorMessage((u.error ?? g.error)!, "Falha ao ler usuários da câmera"));
    setLoadError(undefined);
    setUsers(u.data as CameraUserRow[]);
    setGroups(g.data as CameraGroupRow[]);
  }, [camera.id]);

  useEffect(() => {
    load();
  }, [load]);

  const add = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    const { error } = await devices(camera.id).users.post({ name, password, group });
    setBusy(false);
    if (error) return showToast(errorMessage(error, "Falha ao criar usuário"), "error");
    setName("");
    setPassword("");
    showToast("Usuário criado na câmera", "success");
    load();
  };

  const remove = async (userName: string) => {
    if (!(await confirm({ title: "Gravar na câmera", message: `Remover o usuário "${userName}" da câmera "${camera.name}"?` }))) return;
    const { error } = await devices(camera.id).users({ name: userName }).delete();
    if (error) return showToast(errorMessage(error, "Falha ao remover usuário"), "error");
    showToast("Usuário removido", "success");
    load();
  };

  const changePassword = async (userName: string) => {
    const oldPassword = window.prompt(`Senha atual de "${userName}" na câmera:`);
    if (!oldPassword) return;
    const newPassword = window.prompt(`Nova senha para "${userName}":`);
    if (!newPassword) return;
    const { error } = await devices(camera.id).users({ name: userName }).password.post({ oldPassword, newPassword });
    if (error) return showToast(errorMessage(error, "Falha ao trocar a senha"), "error");
    showToast('Senha alterada; confira logando com a nova antes de confiar (pode não ter feito efeito em algumas câmeras)', "success");
  };

  if (loadError) return <p className="text-sm text-red-400">{loadError}</p>;
  if (!users || !groups) return <p className="text-sm text-mist-400">Lendo...</p>;

  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs text-amber-400">
        Ainda não testado numa câmera real: confira o resultado antes de confiar. Em alguns firmwares a troca de senha do admin pode responder OK sem
        realmente mudar.
      </p>
      <ul className="flex flex-col gap-1 text-sm">
        {users.map((u) => (
          <li key={u.Name} className="
            flex items-center justify-between gap-2 border-b border-gray-700
            py-1
          ">
            <span>
              {u.Name} <span className="text-mist-400">({u.Group})</span>
            </span>
            <div className="flex gap-2">
              <Button variant="secondary" onClick={() => changePassword(u.Name)}>Trocar senha</Button>
              {!u.Reserved && (
                <Button variant="secondary" onClick={() => remove(u.Name)}>Remover</Button>
              )}
            </div>
          </li>
        ))}
      </ul>
      <form onSubmit={add} className="flex flex-col gap-3">
        <Input id="camera-new-user" label="Novo usuário" value={name} onChange={(e) => setName(e.target.value)} required />
        <Input
          id="camera-new-user-password"
          label="Senha"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <Select
          id="camera-new-user-group"
          label="Grupo"
          options={groups.map((g) => ({ value: g.Name, label: g.Name }))}
          value={group}
          onChange={setGroup}
        />
        <Button type="submit" className="self-end px-5" isLoading={busy}>Criar usuário</Button>
      </form>
    </div>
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
            onChange={(value) => change("dayNight", value as DayNight)}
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
      onChange={(value) => settings.change("recordMode", value as RecordMode)}
    />
  );
}
