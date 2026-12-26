import React, { useEffect, useState } from "react";

import { Button } from "@public/components/Button";
import { useConfirm } from "@public/components/ConfirmContext";
import { Input } from "@public/components/Input";
import { Modal } from "@public/components/Modal";
import { useToast } from "@public/components/Toast";

import { TrashIcon } from "@heroicons/react/24/outline";

import { getCamerasEdenClient } from "../CameraPage/device/client";
import { type Camera, errorMessage } from "../CameraPage/device/forms";

const EMPTY = { tplinkDeviceId: "", username: "", password: "", passwordHashed: false };

/** Registers and removes the cameras (DVRIP credentials tied to a TP-Link device). */
export function CamerasModal({
  cameras,
  onChange,
  onClose,
}: {
  cameras: (Camera & { tplinkDeviceId?: string })[];
  onChange: () => void;
  onClose: () => void;
}) {
  const { showToast } = useToast();
  const confirm = useConfirm();
  const [draft, setDraft] = useState(EMPTY);
  const [devices, setDevices] = useState<{ id: string; name: string }[]>([]);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetch("/api/tplink/devices")
      .then((res) => (res.ok ? (res.json() as Promise<{ id: string; name: string }[]>) : Promise.reject()))
      .then(setDevices)
      .catch(() => showToast("Falha ao listar os aparelhos do TP-Link", "error"));
  }, [showToast]);

  const free = devices.filter((device) => !cameras.some((camera) => camera.tplinkDeviceId === device.id));

  const add = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    const { error } = await getCamerasEdenClient().api.cameras.devices.post(draft);
    setBusy(false);
    if (error) return showToast(errorMessage(error, "Falha ao cadastrar a câmera"), "error");
    showToast("Câmera cadastrada", "success");
    setDraft(EMPTY);
    onChange();
  };

  const remove = async (camera: Camera) => {
    const ok = await confirm({
      title: "Remover câmera",
      message: `Remover "${camera.name}"? O histórico e as posições salvas no Integra são apagados. Os vídeos continuam no disco.`,
    });
    if (!ok) return;
    const { error } = await getCamerasEdenClient().api.cameras.devices({ id: camera.id }).delete();
    if (error) return showToast(errorMessage(error, "Falha ao remover a câmera"), "error");
    showToast("Câmera removida", "success");
    onChange();
  };

  return (
    <Modal isOpen onClose={onClose} title="Câmeras">
      {cameras.length === 0 && <p className="text-sm text-mist-400">Nenhuma câmera cadastrada.</p>}
      <ul className="flex flex-col gap-1">
        {cameras.map((camera) => (
          <li key={camera.id} className="
            flex items-center justify-between gap-2 text-sm
          ">
            <span className="truncate">{camera.name}</span>
            <Button variant="secondary" aria-label={`Remover ${camera.name}`} onClick={() => remove(camera)}>
              <TrashIcon className="size-4" />
            </Button>
          </li>
        ))}
      </ul>
      <form onSubmit={add} className="flex flex-col gap-2">
        <h3 className="text-sm font-semibold text-mist-300">Nova câmera</h3>
        <label htmlFor="camera-device" className="text-xs text-mist-300">
          Aparelho do TP-Link
        </label>
        <select
          id="camera-device"
          required
          value={draft.tplinkDeviceId}
          onChange={(e) => setDraft({ ...draft, tplinkDeviceId: e.target.value })}
          className="rounded-md border border-mist-600 bg-gray-900 p-2"
        >
          <option value="">Escolha...</option>
          {free.map((device) => (
            <option key={device.id} value={device.id}>
              {device.name}
            </option>
          ))}
        </select>
        <Input id="camera-username" label="Usuário" required value={draft.username} onChange={(e) => setDraft({ ...draft, username: e.target.value })} />
        <Input id="camera-password" label="Senha" type="password" value={draft.password} onChange={(e) => setDraft({ ...draft, password: e.target.value })} />
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={draft.passwordHashed} onChange={(e) => setDraft({ ...draft, passwordHashed: e.target.checked })} />
          Senha já está em hash
        </label>
        <Button type="submit" isLoading={busy}>
          Cadastrar
        </Button>
      </form>
    </Modal>
  );
}
