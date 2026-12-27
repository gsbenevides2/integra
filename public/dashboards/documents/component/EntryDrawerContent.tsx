import React, { useCallback, useEffect, useRef, useState } from "react";

import { Button } from "@public/components/Button";
import { useConfirm } from "@public/components/Confirm";
import { Drawer } from "@public/components/Drawer";
import { useToast } from "@public/components/Toast";

import { DocumentIcon, FolderIcon } from "@heroicons/react/24/outline";

import { contentUrl, type Entry, errorMessage, getDocumentsEdenClient, type Listing, uploadDocument } from "../client";
import type { EntryDraft } from "./EntryFormModal";
import { FilePreview } from "./FilePreview";

interface Props {
  /** Closed when null. */
  entry: Entry | null;
  /** File inside a referenced folder to preview right away. */
  initialFile?: string;
  onClose: () => void;
  onChanged: () => void;
  onEdit: (draft: EntryDraft) => void;
}

export function EntryDrawerContent({ entry, initialFile, onClose, onChanged, onEdit }: Props) {
  const [items, setItems] = useState<Listing[]>([]);
  const [listError, setListError] = useState("");
  const [file, setFile] = useState("");
  const [version, setVersion] = useState(0);
  const [isSending, setIsSending] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const { showToast } = useToast();
  const confirm = useConfirm();
  const entryId = entry?.id;
  const isFolder = entry?.kind === "folder";

  useEffect(() => setFile(initialFile ?? ""), [entryId, initialFile]);

  const fetchItems = useCallback(async () => {
    setItems([]);
    setListError("");
    if (!entryId || !isFolder) return;
    const { data, error } = await getDocumentsEdenClient().api.documents.entries({ id: entryId }).files.get();
    if (error) setListError(errorMessage(error, "Falha ao listar pasta"));
    else setItems(data as Listing[]);
  }, [entryId, isFolder]);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const send = async (selected: File) => {
    if (!entry) return;
    const options = isFolder ? { name: selected.name } : { overwrite: true };
    if (!isFolder) {
      const ok = await confirm({
        message: `Substituir o conteúdo de "${entry.name}"? A versão atual será perdida.`,
        confirmLabel: "Substituir",
      });
      if (!ok) return;
    }
    setIsSending(true);
    try {
      let result = await uploadDocument(entry.id, selected, options);
      if (result.status === 409 && isFolder) {
        const ok = await confirm({
          message: `"${selected.name}" já existe. Substituir? A versão atual será perdida.`,
          confirmLabel: "Substituir",
        });
        if (!ok) return;
        result = await uploadDocument(entry.id, selected, { ...options, overwrite: true });
      }
      if (!result.ok) return showToast(result.error, "error");
      showToast("Arquivo enviado", "success");
      setVersion((v) => v + 1);
      await fetchItems();
    } finally {
      setIsSending(false);
    }
  };

  const remove = async () => {
    const ok = await confirm({
      message: "Excluir a referência? O arquivo continua no servidor.",
      confirmLabel: "Excluir",
    });
    if (!ok) return;
    const { error } = await getDocumentsEdenClient().api.documents.entries({ id: entry!.id }).delete();
    if (error) return showToast(errorMessage(error, "Falha ao excluir referência"), "error");
    showToast("Referência excluída", "success");
    onChanged();
    onClose();
  };

  const previewName = isFolder ? file.split("/").at(-1)! : (entry?.path.split("/").at(-1) ?? "");
  const showPreview = entry && (!isFolder || file);

  return (
    <Drawer isOpen={entry !== null} onClose={onClose} title={entry?.name} size="xlarge">
      {entry && (
        <>
          <p className="text-xs break-all text-mist-400">{entry.path}</p>
          {entry.description && <p className="text-sm">{entry.description}</p>}
          <div className="flex flex-wrap gap-1 text-xs">
            {entry.tags.map((tag) => <span key={tag} className="
              rounded-full bg-mist-800 px-2 py-0.5
            ">{tag}</span>)}
          </div>
          {Object.entries(entry.metadata).length > 0 && (
            <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
              {Object.entries(entry.metadata).map(([key, value]) => (
                <React.Fragment key={key}>
                  <dt className="text-mist-400">{key}</dt>
                  <dd>{value}</dd>
                </React.Fragment>
              ))}
            </dl>
          )}
          <div className="flex flex-wrap gap-2">
            <Button onClick={() => input.current?.click()} isLoading={isSending}>
              {isFolder ? "Enviar arquivo" : "Substituir arquivo"}
            </Button>
            <Button variant="secondary" onClick={() => onEdit(entry)}>Editar</Button>
            <Button variant="secondary" onClick={remove} className="
              text-red-400
            ">Excluir referência</Button>
            <input
              ref={input}
              type="file"
              aria-label="Arquivo para enviar"
              className="hidden"
              onChange={(e) => {
                const selected = e.target.files?.[0];
                e.target.value = "";
                if (selected) send(selected);
              }}
            />
          </div>

          {showPreview && (
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2 text-sm">
                <span className="truncate font-medium">{previewName}</span>
                <div className="flex shrink-0 items-center gap-2">
                  <a className="underline" href={contentUrl(entry.id, file, { download: "1" })} download>Baixar</a>
                  {isFolder && <Button variant="secondary" onClick={() => setFile("")}>Fechar arquivo</Button>}
                </div>
              </div>
              <FilePreview
                key={`${file}-${version}`}
                name={previewName}
                url={contentUrl(entry.id, file, version ? { v: String(version) } : {})}
              />
            </div>
          )}

          {isFolder && (
            <ul className="flex flex-col text-sm">
              {items.map((item) => (
                <li key={item.name} className="flex items-center gap-2">
                  {item.kind === "folder" ? (
                    <span className="flex flex-1 items-center gap-2 py-1">
                      <FolderIcon className="size-4 shrink-0" />
                      <span className="truncate">{item.name}</span>
                    </span>
                  ) : (
                    <button
                      type="button"
                      className="
                        flex min-w-0 flex-1 cursor-pointer items-center gap-2
                        rounded-sm py-1 text-left
                        hover:bg-gray-800
                      "
                      onClick={() => setFile(item.name)}
                    >
                      <DocumentIcon className="size-4 shrink-0" />
                      <span className="truncate">{item.name}</span>
                    </button>
                  )}
                  <Button
                    variant="secondary"
                    aria-label={`Referenciar ${item.name}`}
                    onClick={() => onEdit({ path: item.path, collectionId: entry.collectionId })}
                  >
                    Referenciar
                  </Button>
                </li>
              ))}
              {listError && <li className="text-red-400">{listError}</li>}
              {!listError && items.length === 0 && <li className="text-mist-400">Pasta vazia</li>}
            </ul>
          )}
        </>
      )}
    </Drawer>
  );
}
