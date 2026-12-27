import React, { useEffect, useState } from "react";

import { Button } from "@public/components/Button";
import { IconButton } from "@public/components/IconButton";
import { Input } from "@public/components/Input";
import { Modal } from "@public/components/Modal";
import { Select } from "@public/components/Select";
import { useToast } from "@public/components/Toast";

import { TrashIcon } from "@heroicons/react/24/outline";

import { type Collection, type Entry, errorMessage, getDocumentsEdenClient } from "../client";
import { collectionOptions } from "../tree";
import { PathPicker } from "./PathPicker";

export interface EntryDraft extends Partial<Omit<Entry, "kind">> {
  path?: string;
}

interface Props {
  /** Closed when null; with an `id` it edits, without one it creates. */
  draft: EntryDraft | null;
  collections: Collection[];
  metadataKeys: string[];
  onClose: () => void;
  onSaved: () => void;
}

type Pair = { key: string; value: string };

const baseName = (path: string) => path.split("/").filter(Boolean).at(-1) ?? "";

export function EntryFormModal({ draft, collections, metadataKeys, onClose, onSaved }: Props) {
  const [path, setPath] = useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");
  const [collectionId, setCollectionId] = useState("");
  const [pairs, setPairs] = useState<Pair[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    if (!draft) return;
    setPath(draft.path ?? "");
    setName(draft.name ?? baseName(draft.path ?? ""));
    setDescription(draft.description ?? "");
    setTags(draft.tags?.join(", ") ?? "");
    setCollectionId(draft.collectionId ?? "");
    setPairs(Object.entries(draft.metadata ?? {}).map(([key, value]) => ({ key, value })));
  }, [draft]);

  const changePair = (index: number, change: Partial<Pair>) =>
    setPairs((current) => current.map((pair, i) => (i === index ? { ...pair, ...change } : pair)));

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!path.startsWith("/")) return showToast("Informe um caminho absoluto", "error");
    if (!name.trim()) return showToast("Informe o nome", "error");
    const body = {
      path,
      name,
      description,
      collectionId: collectionId || null,
      tags: [...new Set(tags.split(",").map((tag) => tag.trim()).filter(Boolean))],
      metadata: Object.fromEntries(
        pairs.filter((pair) => pair.key.trim()).map((pair) => [pair.key.trim(), pair.value.trim()]),
      ),
    };
    const client = getDocumentsEdenClient().api.documents.entries;
    setIsSaving(true);
    try {
      const { error } = draft?.id ? await client({ id: draft.id }).put(body) : await client.post(body);
      if (error) return showToast(errorMessage(error, "Falha ao salvar referência"), "error");
      showToast("Referência salva", "success");
      onSaved();
      onClose();
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Modal isOpen={draft !== null} onClose={onClose} title={draft?.id ? "Editar referência" : "Nova referência"}>
      <form className="flex max-h-[75dvh] flex-col gap-3 overflow-y-auto" onSubmit={save}>
        <Input label="Caminho" id="entryPath" placeholder="/srv/documentos" value={path} onChange={(e) => setPath(e.target.value)} />
        <PathPicker
          onPick={(item) => {
            setPath(item.path);
            if (!name) setName(baseName(item.path));
          }}
        />
        <Input label="Nome" id="entryName" value={name} onChange={(e) => setName(e.target.value)} />
        <Input label="Descrição" id="entryDescription" value={description} onChange={(e) => setDescription(e.target.value)} />
        <Input label="Tags (separadas por vírgula)" id="entryTags" value={tags} onChange={(e) => setTags(e.target.value)} />
        <Select
          label="Coleção"
          options={collectionOptions(collections, "Sem coleção")}
          value={collectionId}
          onChange={setCollectionId}
        />
        <div className="flex flex-col gap-2">
          <span className="text-xs text-mist-300">Metadados</span>
          {pairs.map((pair, index) => (
            <div key={index} className="
              grid grid-cols-[1fr_1fr_auto] items-center gap-2
            ">
              <Input aria-label={`Chave ${index + 1}`} list="metadata-keys" value={pair.key} onChange={(e) => changePair(index, { key: e.target.value })} />
              <Input aria-label={`Valor ${index + 1}`} value={pair.value} onChange={(e) => changePair(index, { value: e.target.value })} />
              <IconButton type="button" aria-label={`Remover metadado ${index + 1}`} onClick={() => setPairs(pairs.filter((_, i) => i !== index))}>
                <TrashIcon className="size-4" />
              </IconButton>
            </div>
          ))}
          <datalist id="metadata-keys">
            {metadataKeys.map((key) => <option key={key} value={key} />)}
          </datalist>
          <Button type="button" variant="secondary" onClick={() => setPairs([...pairs, { key: "", value: "" }])}>
            Adicionar metadado
          </Button>
        </div>
        <div className="mt-1 flex justify-end gap-2">
          <Button type="button" variant="secondary" onClick={onClose}>Cancelar</Button>
          <Button type="submit" isLoading={isSaving}>Salvar</Button>
        </div>
      </form>
    </Modal>
  );
}
