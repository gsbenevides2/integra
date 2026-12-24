import React, { useCallback, useEffect, useMemo, useState } from "react";

import { Button } from "@public/components/Button";
import { useConfirm } from "@public/components/ConfirmContext";
import { Modal } from "@public/components/Modal";
import { useToast } from "@public/components/Toast";

import { getCamerasEdenClient } from "./client";
import { type CameraDescription, describeCamera, type Row } from "./describe";
import {
  type Camera,
  CredentialsForm,
  errorMessage,
  ImageMotionControls,
  NetworkSettingsForm,
  RecordModeSelect,
  useCameraSettings,
  UsersForm,
} from "./forms";
import { RecordingsList } from "./RecordingsList";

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

/** Placeholder cards while the camera is read (a couple of seconds over DVRIP). */
function Skeleton() {
  return (
    <div className="
      grid gap-3
      md:grid-cols-2
    " aria-label="Lendo a câmera">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="h-40 animate-pulse rounded-lg bg-gray-800" />
      ))}
    </div>
  );
}

/** The sections, fading up one after another once the reading arrives. */
function Sections({
  camera,
  d,
  openDialog,
  enableAlarms,
  format,
}: {
  camera: Camera;
  d: CameraDescription;
  openDialog: (dialog: Dialog) => void;
  enableAlarms: () => void;
  format: () => void;
}) {
  const settings = useCameraSettings(camera, d);
  return (
    <div className="
      grid stagger-in gap-3
      md:grid-cols-2
    ">
      <Section title="Aparelho" rows={d.device} />
      <Section title="Rede" rows={d.network} />
      <Section title="Acesso remoto e horário" rows={[...d.remote, ["Alarmes para o Integra", d.alarmsToIntegra ? "Ativos" : "Desligados"]]}>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" onClick={() => openDialog("network")}>
            Ajustes de rede
          </Button>
          {!d.alarmsToIntegra && (
            <Button variant="secondary" onClick={enableAlarms}>
              Ativar alarmes
            </Button>
          )}
        </div>
      </Section>
      <Section title="Imagem e movimento">
        <ImageMotionControls description={d} settings={settings} />
      </Section>
      <Section title="Cartão SD" rows={d.storage ?? undefined}>
        <RecordModeSelect description={d} settings={settings} />
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" onClick={() => openDialog("recordings")}>
            Ver gravações
          </Button>
          <Button variant="secondary" onClick={format}>
            Formatar cartão
          </Button>
        </div>
      </Section>
      <Section title="Vídeo" rows={d.video} />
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

type Dialog = "credentials" | "network" | "recordings" | "raw" | "users";

const DIALOG_TITLES: Record<Dialog, string> = {
  credentials: "Credenciais",
  network: "Ajustes de rede",
  recordings: "Gravações no cartão",
  raw: "Dados brutos",
  users: "Usuários da câmera",
};

/**
 * The camera device behind a Frigate camera, read over DVRIP: model, network,
 * remote access, image, motion, SD card and log. Reversible settings write on
 * change (with undo); the rest asks first. PTZ presets live in the Live tab.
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

  // memoized: the settings controls reset to it whenever a new reading arrives
  const d = useMemo(() => info && describeCamera(info.items, info.host), [info]);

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

  const reboot = async () => {
    const ok = await confirm({
      title: "Gravar na câmera",
      message: `Reiniciar a câmera "${camera.name}"? Gravação e streaming para o Frigate ficam fora do ar por alguns instantes.`,
    });
    if (!ok) return;
    const { error } = await cameras().devices({ id: camera.id }).reboot.post();
    if (error) return showToast(errorMessage(error, "Falha ao reiniciar"), "error");
    showToast("Reiniciando a câmera...", "success");
  };

  const format = async () => {
    const typed = window.prompt(`Isso APAGA todas as gravações do cartão SD da câmera "${camera.name}" e não tem volta. Digite FORMATAR para continuar.`);
    if (typed !== "FORMATAR") return;
    const { error } = await cameras().devices({ id: camera.id }).storage.format.post({ confirm: "FORMATAR" });
    if (error) return showToast(errorMessage(error, "Falha ao formatar o cartão"), "error");
    showToast("Cartão formatado", "success");
    read(camera);
  };


  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => read(camera)} isLoading={reading}>
          Ler de novo
        </Button>
        <Button variant="secondary" onClick={() => setDialog("credentials")}>
          Credenciais
        </Button>
        <Button variant="secondary" onClick={() => setDialog("users")}>
          Usuários
        </Button>
        <Button variant="secondary" onClick={reboot}>
          Reiniciar
        </Button>
        {d && (
          <Button variant="secondary" onClick={() => setDialog("raw")}>
            Dados brutos
          </Button>
        )}
      </div>
      {readError && <p className="text-sm text-red-400">{readError}</p>}
      {!d && !readError && <Skeleton />}
      {d && (
        <Sections
          camera={camera}
          d={d}
          openDialog={setDialog}
          enableAlarms={enableAlarms}
          format={format}
        />
      )}

      <Modal isOpen={!!dialog} onClose={() => setDialog(undefined)} title={dialog ? `${DIALOG_TITLES[dialog]}: ${camera.name}` : ""}>
        {dialog === "credentials" && <CredentialsForm camera={camera} onClose={closeDialog} />}
        {dialog === "network" && d && <NetworkSettingsForm camera={camera} d={d} onClose={closeDialog} />}
        {dialog === "users" && <UsersForm camera={camera} />}
        {dialog === "recordings" && <RecordingsList camera={camera} />}
        {dialog === "raw" && <pre className="
          max-h-[70vh] overflow-auto text-xs whitespace-pre-wrap
        ">{JSON.stringify(info?.items, null, 2)}</pre>}
      </Modal>
    </div>
  );
}
