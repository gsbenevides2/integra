import React, { useCallback, useEffect, useState } from "react";

import { Button } from "@public/components/Button";
import { useConfirm } from "@public/components/ConfirmContext";
import { Input } from "@public/components/Input";
import { Modal } from "@public/components/Modal";
import { useToast } from "@public/components/Toast";

import { getCamerasEdenClient } from "./client";
import { describeCamera, type Preset, type Row } from "./describe";
import { type Camera, CameraSettingsForm, CredentialsForm, errorMessage, NetworkSettingsForm, RecordingsList } from "./forms";

const cameras = () => getCamerasEdenClient().api.cameras;

function Section({ title, rows, children }: { title: string; rows?: Row[]; children?: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-2 rounded-lg bg-gray-800 p-3">
      <h2 className="text-sm font-semibold text-mist-300">{title}</h2>
      {rows && (
        <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
          {rows.map(([label, value]) => (
            <React.Fragment key={label}>
              <dt className="text-mist-400">{label}</dt>
              <dd className="break-all">{value}</dd>
            </React.Fragment>
          ))}
        </dl>
      )}
      {children}
    </section>
  );
}

/** Imports the cameras from Frigate's config; shown when this one is not linked yet. */
function ImportButton({ onDone }: { onDone: () => void }) {
  const [busy, setBusy] = useState(false);
  const [results, setResults] = useState<{ frigate: string; status: string }[]>();
  const { showToast } = useToast();

  const run = async () => {
    setBusy(true);
    const { data, error } = await cameras()["import-frigate"].post();
    setBusy(false);
    if (error) return showToast(errorMessage(error, "Falha ao importar do Frigate"), "error");
    setResults(data);
    onDone();
  };

  return (
    <div className="flex flex-col gap-2">
      <Button onClick={run} isLoading={busy}>
        Importar do Frigate
      </Button>
      {results?.map((r) => (
        <p key={r.frigate} className="text-xs text-mist-400">
          {r.frigate}: {r.status}
        </p>
      ))}
    </div>
  );
}

function Presets({ camera, presets, onChange }: { camera: Camera; presets: Preset[]; onChange: () => void }) {
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const { showToast } = useToast();
  const confirm = useConfirm();
  const presetsApi = cameras().devices({ id: camera.id }).presets;

  const call = async (run: () => Promise<{ error: { value: unknown } | null }>, done: string) => {
    setBusy(true);
    const { error } = await run();
    setBusy(false);
    if (error) return showToast(errorMessage(error, "Falha ao gravar na câmera"), "error");
    showToast(done, "success");
    onChange();
  };

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!(await confirm({ title: "Gravar na câmera", message: `Salvar a posição atual da câmera "${camera.name}" como "${name}"?` }))) return;
    await call(() => presetsApi.post({ name }), "Posição salva");
    setName("");
  };

  const rename = async (preset: Preset) => {
    const newName = window.prompt(`Novo nome para "${preset.PresetName}"`, preset.PresetName)?.trim();
    if (!newName || newName === preset.PresetName) return;
    await call(() => presetsApi({ presetId: preset.Id }).put({ name: newName }), "Posição renomeada");
  };

  const remove = async (preset: Preset) => {
    if (!(await confirm({ title: "Gravar na câmera", message: `Apagar a posição "${preset.PresetName}" da câmera "${camera.name}"?` }))) return;
    await call(() => presetsApi({ presetId: preset.Id }).delete(), "Posição apagada");
  };

  return (
    <Section title="Posições (PTZ)">
      {presets.length === 0 && <p className="text-sm text-mist-400">Nenhuma posição salva.</p>}
      {presets.map((preset) => (
        <div key={preset.Id} className="flex items-center gap-2 text-sm">
          <span className="flex-1">
            {preset.PresetName} <span className="text-mist-400">#{preset.Id}</span>
          </span>
          <Button variant="secondary" disabled={busy} onClick={() => rename(preset)}>
            Renomear
          </Button>
          <Button variant="secondary" disabled={busy} onClick={() => remove(preset)}>
            Apagar
          </Button>
        </div>
      ))}
      <form onSubmit={save} className="flex items-end gap-2">
        <Input id="camera-preset-name" label="Salvar a posição atual como" value={name} onChange={(e) => setName(e.target.value)} required />
        <Button type="submit" isLoading={busy}>
          Salvar
        </Button>
      </form>
      <p className="text-xs text-mist-400">Mova a câmera pela aba Ao vivo antes de salvar. O Frigate só mostra posições novas depois de reiniciar.</p>
    </Section>
  );
}

type Dialog = "credentials" | "network" | "settings" | "recordings" | "raw";

const DIALOG_TITLES: Record<Dialog, string> = {
  credentials: "Credenciais",
  network: "Ajustes de rede",
  settings: "Imagem, movimento e gravação",
  recordings: "Gravações no cartão",
  raw: "Dados brutos",
};

/**
 * The camera device behind a Frigate camera, read over DVRIP: model, network,
 * remote access, image, motion, SD card, PTZ presets and log, with the actions
 * that write to it (each behind a confirmation).
 */
export function DeviceTab({ name }: { name: string }) {
  const [camera, setCamera] = useState<Camera | null>();
  const [info, setInfo] = useState<{ host: string; items: Record<string, unknown> }>();
  const [readError, setReadError] = useState<string>();
  const [linkError, setLinkError] = useState<string>();
  const [reading, setReading] = useState(false);
  const [dialog, setDialog] = useState<Dialog>();
  const { showToast } = useToast();
  const confirm = useConfirm();

  const loadCamera = useCallback(async () => {
    const { data, error } = await cameras().devices["by-frigate"]({ name }).get();
    // only a 404 means "not linked"; any other failure is shown as such
    if (error && error.status !== 404) return setLinkError(errorMessage(error, "Falha ao buscar a câmera"));
    setLinkError(undefined);
    setCamera(error ? null : (data as Camera));
  }, [name]);

  const read = useCallback(async (target: Camera) => {
    setReading(true);
    const { data, error } = await cameras().devices({ id: target.id }).info.get();
    setReading(false);
    if (error) return setReadError(errorMessage(error, "Falha ao ler a câmera"));
    setReadError(undefined);
    setInfo(data);
  }, []);

  useEffect(() => {
    loadCamera();
  }, [loadCamera]);

  useEffect(() => {
    if (camera) read(camera);
  }, [camera, read]);

  if (linkError) return <p className="text-sm text-red-400">{linkError}</p>;
  if (camera === undefined) return <p className="text-sm text-mist-400">Carregando...</p>;
  if (camera === null) {
    return (
      <Section title="Aparelho não ligado">
        <p className="text-sm text-mist-400">
          Esta câmera do Frigate ainda não está ligada a um aparelho. A importação lê o bloco onvif do Frigate, acha o aparelho pelo IP no TP-Link e
          testa a senha antes de salvar.
        </p>
        <ImportButton onDone={loadCamera} />
      </Section>
    );
  }

  const closeDialog = (saved: boolean) => {
    setDialog(undefined);
    if (saved) read(camera);
  };

  const enableAlarms = async () => {
    const ok = await confirm({
      title: "Gravar na câmera",
      message: `Na câmera "${camera.name}": o servidor de alarmes passa a ser o Integra e os alarmes de queda de rede, conflito de IP e falha de login são ligados. Continuar?`,
    });
    if (!ok) return;
    const { data, error } = await cameras().devices({ id: camera.id }).alarms.post();
    if (error) return showToast(errorMessage(error, "Falha ao ativar os alarmes"), "error");
    showToast(`Alarmes ativados${data.skipped.length ? ` (sem suporte: ${data.skipped.join(", ")})` : ""}`, "success");
    read(camera);
  };

  const format = async () => {
    const typed = window.prompt(`Isso APAGA todas as gravações do cartão SD da câmera "${camera.name}" e não tem volta. Digite FORMATAR para continuar.`);
    if (typed !== "FORMATAR") return;
    const { error } = await cameras().devices({ id: camera.id }).storage.format.post({ confirm: "FORMATAR" });
    if (error) return showToast(errorMessage(error, "Falha ao formatar o cartão"), "error");
    showToast("Cartão formatado", "success");
    read(camera);
  };

  const d = info && describeCamera(info.items, info.host);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => read(camera)} isLoading={reading}>
          Ler de novo
        </Button>
        <Button variant="secondary" onClick={() => setDialog("credentials")}>
          Credenciais
        </Button>
        {d && (
          <Button variant="secondary" onClick={() => setDialog("raw")}>
            Dados brutos
          </Button>
        )}
      </div>
      {readError && <p className="text-sm text-red-400">{readError}</p>}
      {!d && !readError && <p className="text-sm text-mist-400">Lendo a câmera...</p>}
      {d && (
        <div className="
          grid gap-3
          md:grid-cols-2
        ">
          <Section title="Aparelho" rows={d.device} />
          <Section title="Rede" rows={d.network} />
          <Section title="Acesso remoto e horário" rows={[...d.remote, ["Alarmes para o Integra", d.alarmsToIntegra ? "Ativos" : "Desligados"]]}>
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" onClick={() => setDialog("network")}>
                Ajustes de rede
              </Button>
              {!d.alarmsToIntegra && (
                <Button variant="secondary" onClick={enableAlarms}>
                  Ativar alarmes
                </Button>
              )}
            </div>
          </Section>
          <Section
            title="Imagem e movimento"
            rows={[
              ...(d.image
                ? ([
                    ["Dia/noite", d.image.label],
                    ["Invertida / espelhada", `${d.image.flip ? "sim" : "não"} / ${d.image.mirror ? "sim" : "não"}`],
                    ["Brilho, contraste, saturação", `${d.image.brightness}, ${d.image.contrast}, ${d.image.saturation}`],
                  ] as Row[])
                : []),
              ...(d.motion ? ([["Detecção de movimento", d.motion.enabled ? `Ligada, sensibilidade ${d.motion.level} de 6` : "Desligada"]] as Row[]) : []),
              ...d.video,
            ]}
          >
            <Button variant="secondary" onClick={() => setDialog("settings")}>
              Ajustar
            </Button>
          </Section>
          <Section title="Cartão SD" rows={[...(d.storage ?? []), ...(d.record ? ([["Gravação", d.record.label]] as Row[]) : [])]}>
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" onClick={() => setDialog("recordings")}>
                Ver gravações
              </Button>
              <Button variant="secondary" onClick={format}>
                Formatar cartão
              </Button>
            </div>
          </Section>
          {d.presets && <Presets camera={camera} presets={d.presets} onChange={() => read(camera)} />}
          <Section title="Registro da câmera (última semana)">
            <ul className="max-h-64 overflow-auto text-xs">
              {d.log.map((entry) => (
                <li key={`${entry.time}${entry.type}${entry.data}`} className="
                  border-b border-gray-700 py-1
                ">
                  <span className="text-mist-400">{entry.time}</span> {entry.type} {entry.user && `· ${entry.user}`}
                </li>
              ))}
            </ul>
          </Section>
        </div>
      )}

      <Modal isOpen={!!dialog} onClose={() => setDialog(undefined)} title={dialog ? `${DIALOG_TITLES[dialog]}: ${camera.name}` : ""}>
        {dialog === "credentials" && <CredentialsForm camera={camera} onClose={closeDialog} />}
        {dialog === "network" && <NetworkSettingsForm camera={camera} onClose={closeDialog} />}
        {dialog === "settings" && d && <CameraSettingsForm camera={camera} description={d} onClose={closeDialog} />}
        {dialog === "recordings" && <RecordingsList camera={camera} />}
        {dialog === "raw" && <pre className="
          max-h-[70vh] overflow-auto text-xs whitespace-pre-wrap
        ">{JSON.stringify(info?.items, null, 2)}</pre>}
      </Modal>
    </div>
  );
}
