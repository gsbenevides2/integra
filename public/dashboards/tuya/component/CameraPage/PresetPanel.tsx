import React, { useCallback, useEffect, useState } from "react";

import { Button } from "@public/components/Button";
import { useConfirm } from "@public/components/ConfirmContext";
import { useToast } from "@public/components/Toast";

import { PencilIcon, TrashIcon, VideoCameraIcon } from "@heroicons/react/24/outline";

import { getFrigateEdenClient } from "../../client";
import { getCamerasEdenClient } from "./device/client";
import { errorMessage } from "./device/forms";

interface Preset {
  Id: number;
  PresetName: string;
  /** When the thumbnail was taken (ms), null when there is none yet. */
  thumbnailAt: number | null;
}

/** How long the camera gets to reach a preset before its first thumbnail is taken. */
export const THUMBNAIL_DELAY_MS = 5000;

const cameras = () => getCamerasEdenClient().api.cameras;

/**
 * The PTZ presets, read from the camera itself (names and thumbnails), next to
 * the live video: click to go there, save the current position, rename in
 * place, delete. A camera not linked to a device falls back to Frigate's own
 * preset list.
 */
export function PresetPanel({
  name,
  frigatePresets,
  send,
}: {
  name: string;
  frigatePresets: string[];
  send: (command: string) => void;
}) {
  // undefined: loading; null: not linked to a device
  const [deviceId, setDeviceId] = useState<string | null>();
  const [presets, setPresets] = useState<Preset[]>();
  const [loadError, setLoadError] = useState<string>();
  const [active, setActive] = useState<number>();
  const [editing, setEditing] = useState<{ id: number; name: string }>();
  const [newName, setNewName] = useState("");
  const [busy, setBusy] = useState(false);
  // presets changed here: Frigate only reads them again after a restart
  const [changed, setChanged] = useState(false);
  const { showToast } = useToast();
  const confirm = useConfirm();

  const reload = useCallback(async (id: string) => {
    const { data, error } = await cameras().devices({ id }).presets.get();
    if (error) return setLoadError(errorMessage(error, "Falha ao ler as posições"));
    setLoadError(undefined);
    setPresets(data);
  }, []);

  useEffect(() => {
    cameras()
      .devices["by-frigate"]({ name })
      .get()
      .then(({ data, error }) => {
        // only "not linked" falls back to Frigate's presets; other failures are shown
        if (error && error.status !== 404) return setLoadError(errorMessage(error, "Falha ao buscar a câmera"));
        setDeviceId(data?.id ?? null);
        if (data) reload(data.id);
      })
      .catch(() => setLoadError("Falha ao buscar a câmera"));
  }, [name, reload]);

  if (deviceId === null) {
    return frigatePresets.length > 0 ? (
      <div className="flex flex-col gap-2">
        <h3 className="text-xs text-mist-400">Posições salvas</h3>
        <div className="flex flex-wrap gap-2">
          {frigatePresets.map((preset) => (
            <Button key={preset} variant="secondary" className="
              border border-gray-600
            " onClick={() => send(`preset_${preset}`)}>
              Posição {preset}
            </Button>
          ))}
        </div>
      </div>
    ) : null;
  }

  const presetsApi = deviceId ? cameras().devices({ id: deviceId }).presets : undefined;

  /** Runs a write, then reloads the list; false when it failed (already reported). */
  const write = async (run: () => Promise<{ error: { value: unknown } | null }>, failure: string) => {
    setBusy(true);
    const { error } = await run();
    setBusy(false);
    if (error) {
      showToast(errorMessage(error, failure), "error");
      return false;
    }
    setChanged(true);
    await reload(deviceId!);
    return true;
  };

  const goTo = async (preset: Preset) => {
    setActive(preset.Id);
    const { error } = await presetsApi!({ presetId: preset.Id }).goto.post();
    if (error) return showToast(errorMessage(error, "Falha ao mover a câmera"), "error");
    // presets saved before thumbnails existed get theirs on the first visit
    if (preset.thumbnailAt === null) {
      setTimeout(async () => {
        const { error: thumbError } = await presetsApi!({ presetId: preset.Id }).thumbnail.post();
        if (!thumbError) reload(deviceId!);
      }, THUMBNAIL_DELAY_MS);
    }
  };

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    const label = newName.trim();
    const before = presets ?? [];
    setBusy(true);
    const { data, error } = await presetsApi!.post({ name: label });
    setBusy(false);
    if (error) return showToast(errorMessage(error, "Falha ao salvar a posição"), "error");
    setNewName("");
    setChanged(true);
    await reload(deviceId!);
    const created = data.find((p) => !before.some((b) => b.Id === p.Id));
    showToast(
      `Posição "${label}" salva`,
      "success",
      created && {
        label: "Desfazer",
        onClick: () => write(() => presetsApi!({ presetId: created.Id }).delete(), "Falha ao desfazer"),
      },
    );
  };

  const rename = async (event: React.FormEvent) => {
    event.preventDefault();
    const { id, name: label } = editing!;
    const current = presets?.find((p) => p.Id === id);
    if (!label.trim() || label.trim() === current?.PresetName) return setEditing(undefined);
    if (await write(() => presetsApi!({ presetId: id }).put({ name: label.trim() }), "Falha ao renomear")) setEditing(undefined);
  };

  const remove = async (preset: Preset) => {
    if (!(await confirm({ title: "Apagar posição", message: `Apagar a posição "${preset.PresetName}" da câmera?` }))) return;
    await write(() => presetsApi!({ presetId: preset.Id }).delete(), "Falha ao apagar a posição");
  };

  const restartFrigate = async () => {
    const ok = await confirm({
      title: "Reiniciar o Frigate",
      message: "O Frigate reinicia para ler as posições novas: todas as câmeras param de gravar e detectar por uns 30 segundos. Continuar?",
    });
    if (!ok) return;
    const { error } = await getFrigateEdenClient().api.frigate.restart.post();
    if (error) return showToast("Falha ao reiniciar o Frigate", "error");
    setChanged(false);
    showToast("Frigate reiniciando; volta em uns 30 segundos", "success");
  };

  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-xs text-mist-400">Posições</h3>
      {loadError && <p className="text-xs text-red-400">{loadError}</p>}
      {!presets && !loadError && (
        <div className="flex flex-col gap-2" aria-label="Carregando posições">
          {[0, 1].map((i) => (
            <div key={i} className="
              h-12 animate-pulse rounded-lg bg-gray-700/60
            " />
          ))}
        </div>
      )}
      {presets?.length === 0 && <p className="text-xs text-mist-500">Nenhuma posição salva. Mova a câmera e salve abaixo.</p>}
      {presets && presets.length > 0 && (
        <ul className="flex stagger-in flex-col gap-1.5">
          {presets.map((preset) => (
            <li
              key={preset.Id}
              className={`
                flex items-center gap-2 rounded-lg border p-1 transition-colors
                ${active === preset.Id ? "border-mist-400 bg-gray-700/60" : `
                  border-transparent
                  hover:bg-gray-700/40
                `}
              `}
            >
              {editing?.id === preset.Id ? (
                <form onSubmit={rename} className="
                  flex flex-1 items-center gap-2
                ">
                  <input
                    aria-label={`Novo nome para ${preset.PresetName}`}
                    autoFocus
                    maxLength={32}
                    value={editing.name}
                    onChange={(e) => setEditing({ id: preset.Id, name: e.target.value })}
                    onKeyDown={(e) => e.key === "Escape" && setEditing(undefined)}
                    onBlur={rename}
                    className="
                      min-w-0 flex-1 rounded-sm border border-mist-600
                      bg-gray-900 px-2 py-1 text-sm outline-0
                      focus:border-mist-300
                    "
                  />
                </form>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => goTo(preset)}
                    title={`Ir para ${preset.PresetName}`}
                    className="
                      flex min-w-0 flex-1 cursor-pointer items-center gap-2
                      text-left
                    "
                  >
                    {preset.thumbnailAt ? (
                      <img
                        src={`/api/cameras/devices/${deviceId}/presets/${preset.Id}/thumbnail.jpg?t=${preset.thumbnailAt}`}
                        alt=""
                        className="
                          h-10 w-16 shrink-0 animate-fade-in rounded-sm
                          object-cover
                        "
                      />
                    ) : (
                      <span className="
                        flex h-10 w-16 shrink-0 items-center justify-center
                        rounded-sm bg-gray-700
                      ">
                        <VideoCameraIcon className="size-4 text-mist-500" />
                      </span>
                    )}
                    <span className="truncate text-sm">{preset.PresetName}</span>
                  </button>
                  <button
                    type="button"
                    aria-label={`Renomear ${preset.PresetName}`}
                    onClick={() => setEditing({ id: preset.Id, name: preset.PresetName })}
                    className="
                      cursor-pointer rounded-sm p-1.5 text-mist-400
                      hover:bg-gray-600 hover:text-mist-200
                    "
                  >
                    <PencilIcon className="size-4" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Apagar ${preset.PresetName}`}
                    onClick={() => remove(preset)}
                    className="
                      cursor-pointer rounded-sm p-1.5 text-mist-400
                      hover:bg-gray-600 hover:text-red-300
                    "
                  >
                    <TrashIcon className="size-4" />
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
      {presets && (
        <form onSubmit={save} className="flex animate-fade-up gap-2">
          <input
            aria-label="Nome da nova posição"
            placeholder="Garagem"
            required
            maxLength={32}
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            className="
              min-w-0 flex-1 rounded-md border border-mist-600 bg-gray-900 px-2
              text-sm outline-0
              focus:border-mist-300
            "
          />
          <Button type="submit" variant="secondary" isLoading={busy}>
            Salvar aqui
          </Button>
        </form>
      )}
      {changed && (
        <div className="
          flex animate-fade-up items-center justify-between gap-2 rounded-lg
          bg-gray-700/50 p-2 text-xs
        ">
          <span className="text-mist-300">O Frigate só vê as mudanças depois de reiniciar.</span>
          <Button variant="secondary" onClick={restartFrigate}>
            Atualizar no Frigate
          </Button>
        </div>
      )}
    </div>
  );
}
