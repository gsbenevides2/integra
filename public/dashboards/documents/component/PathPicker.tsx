import React, { useState } from "react";

import { Button } from "@public/components/Button";
import { useToast } from "@public/components/Toast";

import { DocumentIcon, FolderIcon } from "@heroicons/react/24/outline";

import { errorMessage, getDocumentsEdenClient, type Listing } from "../client";

/** Walks the allowed folders of the server; `onPick` receives the chosen path. */
export function PathPicker({ onPick }: { onPick: (item: Listing) => void }) {
  const [items, setItems] = useState<Listing[] | null>(null);
  const [trail, setTrail] = useState<Listing[]>([]);
  const { showToast } = useToast();

  const open = async (next: Listing[]) => {
    const path = next.at(-1)?.path;
    const { data, error } = await getDocumentsEdenClient().api.documents.browse.get({
      query: path ? { path } : {},
    });
    if (error) return showToast(errorMessage(error, "Falha ao listar pasta"), "error");
    setTrail(next);
    setItems(data as Listing[]);
  };

  const pick = (item: Listing) => {
    setItems(null);
    onPick(item);
  };

  if (!items) {
    return (
      <Button type="button" variant="secondary" onClick={() => open([])}>
        Procurar no servidor
      </Button>
    );
  }

  return (
    <div className="flex flex-col gap-1 rounded-md border border-mist-700 p-2">
      <div className="flex items-center justify-between gap-2">
        <span className="truncate text-xs text-mist-400">{trail.at(-1)?.path ?? "Pastas permitidas"}</span>
        <div className="flex shrink-0">
          {trail.length > 0 && (
            <>
              <Button type="button" variant="secondary" onClick={() => open(trail.slice(0, -1))}>Voltar</Button>
              <Button type="button" variant="secondary" onClick={() => pick(trail.at(-1)!)}>Usar esta pasta</Button>
            </>
          )}
        </div>
      </div>
      <ul className="max-h-40 overflow-auto text-sm">
        {items.map((item) => (
          <li key={item.path}>
            <button
              type="button"
              className="
                flex w-full cursor-pointer items-center gap-2 rounded-sm p-1
                text-left
                hover:bg-gray-700
              "
              onClick={() => (item.kind === "folder" ? open([...trail, item]) : pick(item))}
            >
              {item.kind === "folder" ? <FolderIcon className="size-4 shrink-0" /> : <DocumentIcon className="
                size-4 shrink-0
              " />}
              <span className="truncate">{item.name}</span>
            </button>
          </li>
        ))}
        {items.length === 0 && <li className="text-mist-400">Pasta vazia</li>}
      </ul>
    </div>
  );
}
