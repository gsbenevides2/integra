import React, { useCallback, useEffect, useState } from "react";

import { Button } from "@public/components/Button";
import { useConfirm } from "@public/components/ConfirmContext";
import { Input } from "@public/components/Input";
import { Modal } from "@public/components/Modal";
import { Select } from "@public/components/Select";
import { Switch } from "@public/components/Switch";
import { useToast } from "@public/components/Toast";

import { getTplinkEdenClient } from "../tplink/client";
import { getCamerasEdenClient } from "./client";

interface Camera {
  id: string;
  name: string;
  tplinkDeviceId: string;
  username: string;
  passwordHashed: boolean;
}

const EMPTY = { tplinkDeviceId: "", username: "admin", password: "", passwordHashed: false };

function CameraForm({ camera, onClose }: { camera: Camera | null; onClose: (saved: boolean) => void }) {
  const [form, setForm] = useState(camera ? { ...camera, password: "" } : EMPTY);
  const { showToast } = useToast();
  const [devices, setDevices] = useState<{ label: string; value: string }[]>([]);
  const set = (patch: Partial<typeof form>) => setForm((f) => ({ ...f, ...patch }));

  useEffect(() => {
    getTplinkEdenClient()
      .api.tplink.devices.get()
      .then(({ data, error }) => {
        if (error) return showToast("Falha ao listar os aparelhos do TP-Link", "error");
        setDevices(data.filter((d) => d.type === "client").map((d) => ({ label: d.name, value: d.id })));
      });
  }, [showToast]);

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    const body = {
      tplinkDeviceId: form.tplinkDeviceId,
      username: form.username,
      passwordHashed: form.passwordHashed,
      // empty password on edit keeps the stored one
      ...(form.password || !camera ? { password: form.password } : {}),
    };
    const devices = getCamerasEdenClient().api.cameras.devices;
    const { error } = camera
      ? await devices({ id: camera.id }).put(body)
      : await devices.post(body as typeof body & { password: string });
    if (error) return showToast("Falha ao salvar a câmera", "error");
    onClose(true);
  };

  return (
    <form onSubmit={save} className="flex flex-col gap-3">
      <Select
        id="camera-device"
        label="Aparelho no TP-Link"
        placeholder="Escolha a câmera"
        options={devices}
        value={form.tplinkDeviceId}
        onChange={(e) => set({ tplinkDeviceId: e.target.value })}
        required
      />
      <Input id="camera-user" label="Usuário" value={form.username} onChange={(e) => set({ username: e.target.value })} required />
      <Input
        id="camera-password"
        label={camera ? "Senha (vazio mantém a atual)" : "Senha"}
        type="password"
        value={form.password}
        onChange={(e) => set({ password: e.target.value })}
      />
      <Switch
        label="Senha já está em hash (8 caracteres)"
        checked={form.passwordHashed}
        onChange={(passwordHashed) => set({ passwordHashed })}
      />
      <Button type="submit">Salvar</Button>
    </form>
  );
}

const DEFAULT_NTP = "a.st1.ntp.br";

function NetworkSettingsForm({ camera, onClose }: { camera: Camera; onClose: () => void }) {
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
    if (changes.length === 0) return onClose();
    if (!(await confirm({ title: "Gravar na câmera", message: `Na câmera "${camera.name}": ${changes.join("; ")}. Continuar?` }))) return;
    const { data, error } = await getCamerasEdenClient()
      .api.cameras.devices({ id: camera.id })
      ["network-settings"].post({ disableUpnp, disableCloud, ...(ntpServer ? { ntpServer } : {}) });
    if (error) return showToast((error.value as { error?: string })?.error ?? "Falha ao gravar na câmera", "error");
    const skipped = data.skipped.length ? ` (sem suporte: ${data.skipped.join(", ")})` : "";
    showToast(`Ajustes gravados${skipped}`, "success");
    onClose();
  };

  return (
    <form onSubmit={apply} className="flex flex-col gap-3">
      <Switch label="Desligar UPnP" checked={disableUpnp} onChange={setDisableUpnp} />
      <Switch label="Desligar nuvem/P2P" checked={disableCloud} onChange={setDisableCloud} />
      <Input
        id="camera-ntp"
        label="Servidor NTP (vazio não altera)"
        value={ntpServer}
        onChange={(e) => setNtpServer(e.target.value.trim())}
      />
      <Button type="submit">Aplicar</Button>
    </form>
  );
}

export function RegisteredCameras() {
  const [cameras, setCameras] = useState<Camera[]>([]);
  const [editing, setEditing] = useState<Camera | null | undefined>(undefined);
  const [info, setInfo] = useState<{ name: string; text: string }>();
  const [reading, setReading] = useState<string>();
  const [tuning, setTuning] = useState<Camera>();
  const { showToast } = useToast();
  const confirm = useConfirm();

  const load = useCallback(async () => {
    const { data, error } = await getCamerasEdenClient().api.cameras.devices.get();
    if (error) showToast("Falha ao listar as câmeras cadastradas", "error");
    else setCameras(data as Camera[]);
  }, [showToast]);

  useEffect(() => {
    load();
  }, [load]);

  const readInfo = async (camera: Camera) => {
    setReading(camera.id);
    const { data, error } = await getCamerasEdenClient().api.cameras.devices({ id: camera.id }).info.get();
    setReading(undefined);
    if (error) return showToast((error.value as { error?: string })?.error ?? "Falha ao ler a câmera", "error");
    setInfo({ name: camera.name, text: JSON.stringify(data.items, null, 2) });
  };

  const enableAlarms = async (camera: Camera) => {
    const ok = await confirm({
      title: "Gravar na câmera",
      message: `Isso grava na câmera "${camera.name}": o servidor de alarmes passa a ser o Integra e os alarmes de queda de rede, conflito de IP e falha de login são ligados. Continuar?`,
    });
    if (!ok) return;
    const { data, error } = await getCamerasEdenClient().api.cameras.devices({ id: camera.id }).alarms.post();
    if (error) return showToast((error.value as { error?: string })?.error ?? "Falha ao ativar os alarmes", "error");
    const skipped = data.skipped.length ? ` (sem suporte: ${data.skipped.join(", ")})` : "";
    showToast(`Alarmes ativados${skipped}`, "success");
  };

  const remove = async (camera: Camera) => {
    if (!(await confirm({ message: `Remover a câmera "${camera.name}"?` }))) return;
    const { error } = await getCamerasEdenClient().api.cameras.devices({ id: camera.id }).delete();
    if (error) return showToast("Falha ao remover a câmera", "error");
    load();
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <p className="text-xs text-mist-400">Câmeras cadastradas (acesso com senha)</p>
        <Button variant="secondary" onClick={() => setEditing(null)}>Cadastrar</Button>
      </div>
      {cameras.map((camera) => (
        <div key={camera.id} className="
          flex flex-wrap items-center gap-2 rounded-md bg-gray-800 p-3 text-sm
        ">
          <p className="flex-1">
            {camera.name} <span className="text-mist-400">{camera.username}</span>
          </p>
          <Button onClick={() => readInfo(camera)} isLoading={reading === camera.id}>Ler configuração</Button>
          <Button variant="secondary" onClick={() => enableAlarms(camera)}>Ativar alarmes</Button>
          <Button variant="secondary" onClick={() => setTuning(camera)}>Ajustes de rede</Button>
          <Button variant="secondary" onClick={() => setEditing(camera)}>Editar</Button>
          <Button variant="secondary" onClick={() => remove(camera)}>Remover</Button>
        </div>
      ))}

      <Modal isOpen={editing !== undefined} onClose={() => setEditing(undefined)} title={editing ? "Editar câmera" : "Cadastrar câmera"}>
        {editing !== undefined && (
          <CameraForm
            camera={editing}
            onClose={(saved) => {
              setEditing(undefined);
              if (saved) load();
            }}
          />
        )}
      </Modal>
      <Modal isOpen={!!tuning} onClose={() => setTuning(undefined)} title={`Ajustes de rede: ${tuning?.name ?? ""}`}>
        {tuning && <NetworkSettingsForm camera={tuning} onClose={() => setTuning(undefined)} />}
      </Modal>
      <Modal isOpen={!!info} onClose={() => setInfo(undefined)} title={`Configuração: ${info?.name ?? ""}`}>
        <pre className="max-h-[70vh] overflow-auto text-xs whitespace-pre-wrap">{info?.text}</pre>
      </Modal>
    </div>
  );
}
