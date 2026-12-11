import React, { useCallback, useState } from "react";

import { type Platform, supportsIgnoreSsl } from "@server/modules/status-platform/model";
import { useConfirm } from "@public/components/ConfirmContext";
import { IconButton } from "@public/components/IconButton";
import { useToast } from "@public/components/Toast";

import {
  ArrowTopRightOnSquareIcon,
  PencilIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";

import { getStatusPlatformEdenClient } from "../../client";
import { PLATFORM_LABELS } from "../../labels";

interface Props {
  id: string;
  name: string;
  url: string;
  type: Platform;
  ignoreSsl: boolean;
  status: "OK" | "DOWN" | null;
  problemDescription: string | null;
  onDeleted: () => void;
  onEdit: () => void;
  onOpenHistory: () => void;
}

export function Card({
  id,
  name,
  url,
  type,
  ignoreSsl,
  status,
  problemDescription,
  onDeleted,
  onEdit,
  onOpenHistory,
}: Props) {
  const [isDeleting, setIsDeleting] = useState(false);
  const { showToast } = useToast();
  const confirm = useConfirm();

  const deletePlatform = useCallback(async () => {
    const confirmed = await confirm({
      title: "Excluir plataforma",
      message: `Tem certeza de que deseja excluir "${name}"? Esta ação não pode ser desfeita.`,
      confirmLabel: "Excluir",
    });
    if (!confirmed) return;

    setIsDeleting(true);
    const { error } = await getStatusPlatformEdenClient()
      .api["status-platform"]({ id })
      .delete();
    if (error) {
      showToast("Falha ao excluir plataforma", "error");
      setIsDeleting(false);
      return;
    }
    showToast("Plataforma excluída", "success");
    onDeleted();
  }, [confirm, id, name, onDeleted, showToast]);

  return (
    <div
      className={`
        flex cursor-pointer flex-col gap-1 rounded-md bg-gray-800 p-2 text-sm
        transition-opacity
        hover:bg-gray-700
        ${isDeleting ? "pointer-events-none opacity-50" : ""}
      `}
      onClick={onOpenHistory}
    >
      <div className="flex justify-between">
        <div>
          <p>Nome: {name}</p>
          <p>URL: {url}</p>
          <p>Tipo: {PLATFORM_LABELS[type] ?? type}</p>
          {ignoreSsl && supportsIgnoreSsl(type) && (
            <p className="text-xs text-mist-400">SSL ignorado</p>
          )}
        </div>
        <div className="flex flex-col gap-0.5">
          <IconButton
            className="hover:bg-gray-500"
            aria-label={`Editar ${name}`}
            onClick={(e) => {
              e.stopPropagation();
              onEdit();
            }}
            disabled={isDeleting}
          >
            <PencilIcon className="size-4.5" />
          </IconButton>
          <IconButton
            className="hover:bg-gray-500"
            aria-label={`Excluir ${name}`}
            onClick={(e) => {
              e.stopPropagation();
              deletePlatform();
            }}
            disabled={isDeleting}
          >
            <TrashIcon className="size-4.5" />
          </IconButton>
          <IconButton
            className="hover:bg-gray-500"
            aria-label={`Abrir ${name}`}
            onClick={(e) => {
              e.stopPropagation();
              window.open(url);
            }}
            disabled={isDeleting}
          >
            <ArrowTopRightOnSquareIcon className="size-4.5" />
          </IconButton>
        </div>
      </div>
      <div>
        <div className="flex items-center gap-1">
          <div
            className={`
              size-2 rounded-full
              ${
              status === "OK"
                ? "bg-green-700"
                : status === "DOWN"
                  ? "bg-red-700"
                  : "bg-gray-600"
            }
            `}
          />
          <p>
            Status:{" "}
            {status === "OK"
              ? "Operacional"
              : status === "DOWN"
                ? "Fora do ar"
                : "Ainda não verificado"}
          </p>
        </div>
        {status === "DOWN" && problemDescription && (
          <p
            className="mt-0.5 line-clamp-2 text-xs text-red-400"
            title={problemDescription}
          >
            {problemDescription}
          </p>
        )}
      </div>
    </div>
  );
}
