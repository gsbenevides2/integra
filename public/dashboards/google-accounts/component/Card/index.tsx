import React from "react";

import { useConfirm } from "@public/components/ConfirmContext";
import { useToast } from "@public/components/Toast";

import { TrashIcon } from "@heroicons/react/24/outline";

import { getGoogleAccountsEdenClient } from "../../client";
import type { GoogleAccountSummary } from "../../index";

/** Human label for each capability group the accounts route may report missing. */
const GROUP_LABELS: Record<string, string> = {
  calendarRead: "Ler agenda",
  calendarWrite: "Editar agenda",
  gmailRead: "Ler e-mails",
  gmailModify: "Organizar e-mails",
  gmailSend: "Enviar e-mails",
};

interface Props {
  account: GoogleAccountSummary;
  onChanged: () => void;
}

export function GoogleAccountCard({ account, onChanged }: Props) {
  const { showToast } = useToast();
  const confirm = useConfirm();
  const { email, missingGroups } = account;

  const remove = async () => {
    const ok = await confirm({
      title: "Remover conta",
      message: `Remover a conta Google "${email}"?`,
    });
    if (!ok) return;
    const { error } = await getGoogleAccountsEdenClient()
      .api.google.accounts({ email })
      .delete();
    if (error) {
      showToast("Falha ao remover a conta", "error");
      return;
    }
    showToast("Conta removida", "success");
    onChanged();
  };

  return (
    <div className="flex flex-col gap-2 rounded-lg bg-gray-800 p-3">
      <div className="flex items-center justify-between gap-3">
        <span className="truncate text-sm">{email}</span>
        <button
          type="button"
          onClick={remove}
          className="
            shrink-0 cursor-pointer rounded-full p-1 text-mist-300
            transition-colors
            hover:bg-gray-700
          "
        >
          <TrashIcon className="size-4" />
        </button>
      </div>
      {missingGroups.length === 0 ? (
        <span className="text-xs text-mist-300">Todas as permissões concedidas</span>
      ) : (
        <div className="flex flex-wrap items-center gap-2">
          {missingGroups.map((group) => (
            <a
              key={group}
              href={`/api/google/oauth/scope?group=${group}`}
              className="
                rounded-full bg-amber-900/60 px-2 py-0.5 text-xs text-amber-200
                transition-colors
                hover:bg-amber-800
              "
            >
              Autorizar {GROUP_LABELS[group] ?? group}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
