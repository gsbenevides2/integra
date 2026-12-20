import React, { useCallback, useState } from "react";

import {
  type Platform,
  PLATFORMS,
  supportsIgnoreSsl,
} from "@server/modules/status-platform/model";
import { Button } from "@public/components/Button";
import { Input } from "@public/components/Input";
import { Modal } from "@public/components/Modal";
import { Select } from "@public/components/Select";
import { Switch } from "@public/components/Switch";
import { useToast } from "@public/components/Toast";

import { getStatusPlatformEdenClient } from "../../client";
import { PLATFORM_LABELS } from "../../labels";

export interface PlatformFormValues {
  id: string;
  name: string;
  url: string;
  type: Platform;
  ignoreSsl: boolean;
}

interface Props {
  onClose: () => void;
  onSaved: () => void;
  isOpen: boolean;
  platform?: PlatformFormValues;
}

function isValidPlatform(value: string): value is Platform {
  return (PLATFORMS as readonly string[]).includes(value);
}

/**
 * Form fields. Keeps the selected type in its own state so the SSL option only
 * appears for types where it has an effect; it remounts with the form.
 */
function PlatformFields({ platform }: { platform?: PlatformFormValues }) {
  const [selectedType, setSelectedType] = useState<string>(platform?.type ?? "");
  const [ignoreSsl, setIgnoreSsl] = useState(platform?.ignoreSsl ?? false);

  return (
    <>
      <Input
        label="Nome"
        type="text"
        id="name"
        placeholder="Digite o nome da plataforma"
        defaultValue={platform?.name}
      />
      <Input
        label="URL"
        type="text"
        id="url"
        placeholder="Digite a URL da plataforma"
        defaultValue={platform?.url}
      />
      <Select
        label="Tipo"
        id="type"
        defaultValue={platform?.type ?? ""}
        onChange={(value) => setSelectedType(value)}
        placeholder="Selecione o tipo da plataforma"
        options={PLATFORMS.map((option) => ({
          label: PLATFORM_LABELS[option],
          value: option,
        }))}
      />
      {isValidPlatform(selectedType) && supportsIgnoreSsl(selectedType) && (
        <>
          {/* The form reads its values with FormData; the switch is not a form control. */}
          <input type="hidden" name="ignoreSsl" value={ignoreSsl ? "on" : ""} />
          <Switch
            label="Ignorar erros de certificado SSL/TLS"
            checked={ignoreSsl}
            onChange={setIgnoreSsl}
          />
        </>
      )}
    </>
  );
}

export function PlatformFormModal({
  onClose,
  onSaved,
  isOpen,
  platform,
}: Props) {
  const [isSaving, setIsSaving] = useState(false);
  const { showToast } = useToast();
  const isEditing = Boolean(platform);

  const savePlatform = useCallback(
    (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const formData = new FormData(event.currentTarget);
      const name = formData.get("name")?.toString();
      const type = formData.get("type")?.toString();
      const url = formData.get("url")?.toString();
      if (!name) return showToast("Informe o nome", "error");
      if (!type) return showToast("Informe o tipo", "error");
      if (!url) return showToast("Informe a URL", "error");
      if (!isValidPlatform(type)) return showToast("Tipo inválido", "error");
      // Only types that honour the option may store it, whatever the switch holds.
      const ignoreSsl =
        supportsIgnoreSsl(type) && formData.get("ignoreSsl") === "on";

      const client = getStatusPlatformEdenClient();

      setIsSaving(true);
      const request = platform
        ? client.api["status-platform"]({ id: platform.id }).patch({
            name,
            type,
            url,
            ignoreSsl,
          })
        : client.api["status-platform"].post({ name, type, url, ignoreSsl });

      request
        .then(({ error }) => {
          if (error) {
            showToast(isEditing ? "Falha ao atualizar" : "Falha ao salvar", "error");
            return;
          }
          showToast(
            isEditing ? "Plataforma atualizada" : "Plataforma salva",
            "success",
          );
          onSaved();
          onClose();
        })
        .catch(() => {
          showToast(isEditing ? "Falha ao atualizar" : "Falha ao salvar", "error");
        })
        .finally(() => {
          setIsSaving(false);
        });
    },
    [isEditing, onClose, onSaved, platform, showToast],
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? "Editar plataforma" : "Adicionar plataforma"}
    >
      <form
        className="flex flex-col gap-3"
        onSubmit={savePlatform}
        key={platform?.id ?? "new"}
      >
        <PlatformFields platform={platform} />
        <div className="mt-1 flex justify-end gap-2">
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            disabled={isSaving}
          >
            Cancelar
          </Button>
          <Button type="submit" variant="primary" isLoading={isSaving}>
            Salvar
          </Button>
        </div>
      </form>
    </Modal>
  );
}
