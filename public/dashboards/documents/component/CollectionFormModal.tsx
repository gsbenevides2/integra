import React, { useState } from "react";

import { Button } from "@public/components/Button";
import { useConfirm } from "@public/components/Confirm";
import { Input } from "@public/components/Input";
import { Modal } from "@public/components/Modal";
import { Select } from "@public/components/Select";
import { useToast } from "@public/components/Toast";

import { type Collection, errorMessage, getDocumentsEdenClient } from "../client";
import { collectionOptions } from "../tree";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSaved: () => void;
  collections: Collection[];
  collection?: Collection;
  /** Parent preselected when creating. */
  parentId?: string | null;
}

export function CollectionFormModal({ isOpen, onClose, onSaved, collections, collection, parentId }: Props) {
  const [isSaving, setIsSaving] = useState(false);
  const { showToast } = useToast();
  const confirm = useConfirm();
  const client = getDocumentsEdenClient().api.documents.collections;

  const finish = (message: string) => {
    showToast(message, "success");
    onSaved();
    onClose();
  };

  const save = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = form.get("collectionName")?.toString().trim();
    if (!name) return showToast("Informe o nome", "error");
    const body = { name, parentId: form.get("parentId")?.toString() || null };
    setIsSaving(true);
    try {
      const { error } = collection ? await client({ id: collection.id }).put(body) : await client.post(body);
      if (error) return showToast(errorMessage(error, "Falha ao salvar coleção"), "error");
      finish("Coleção salva");
    } finally {
      setIsSaving(false);
    }
  };

  const remove = async () => {
    const ok = await confirm({
      message: "Excluir a coleção e suas subcoleções? As referências e os arquivos continuam existindo.",
      confirmLabel: "Excluir",
    });
    if (!ok) return;
    const { error } = await client({ id: collection!.id }).delete();
    if (error) return showToast(errorMessage(error, "Falha ao excluir coleção"), "error");
    finish("Coleção excluída");
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={collection ? "Editar coleção" : "Nova coleção"}>
      <form className="flex flex-col gap-3" onSubmit={save} key={`${isOpen}-${collection?.id ?? parentId}`}>
        <Input label="Nome da coleção" id="collectionName" defaultValue={collection?.name} />
        <Select
          label="Dentro de"
          id="parentId"
          options={collectionOptions(collections, "Raiz", collection?.id)}
          defaultValue={(collection ? collection.parentId : parentId) ?? ""}
        />
        <div className="mt-1 flex justify-end gap-2">
          {collection && (
            <Button type="button" variant="secondary" onClick={remove} className="
              mr-auto text-red-400
            ">
              Excluir
            </Button>
          )}
          <Button type="button" variant="secondary" onClick={onClose}>Cancelar</Button>
          <Button type="submit" isLoading={isSaving}>Salvar</Button>
        </div>
      </form>
    </Modal>
  );
}
