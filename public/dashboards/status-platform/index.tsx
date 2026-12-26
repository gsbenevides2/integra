import React, { useCallback, useEffect, useState } from "react";

import type { Platform } from "@server/modules/status-platform/model";
import { Button } from "@public/components/Button";
import {
  DashboardData,
  useGlobalDrawer,
} from "@public/components/GlobalDrawerContext/context";
import { IconButton } from "@public/components/IconButton";
import { useToast } from "@public/components/Toast";

import {
  ArrowPathIcon,
  Bars3Icon,
  PlusIcon,
  ServerStackIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/outline";

import { getStatusPlatformEdenClient } from "./client";
import { Card } from "./component/Card";
import { CardSkeleton } from "./component/CardSkeleton";
import { HistoryModal } from "./component/HistoryModal";
import {
  PlatformFormModal,
  type PlatformFormValues,
} from "./component/PlatformFormModal";

interface PlatformRow {
  id: string;
  name: string;
  url: string;
  type: Platform;
  ignoreSsl: boolean;
  status: "OK" | "DOWN" | null;
  problemDescription: string | null;
  lastCheckedAt: Date | string | null;
}

function StatusPlatformDashboard() {
  const globalDrawer = useGlobalDrawer();
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingPlatform, setEditingPlatform] = useState<PlatformFormValues>();
  const [historyPlatform, setHistoryPlatform] = useState<{
    id: string;
    name: string;
    url: string;
  }>();
  const [platforms, setPlatforms] = useState<PlatformRow[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { showToast } = useToast();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchPlatforms = useCallback(
    async (useLoading: boolean) => {
      if (useLoading) setIsLoading(true);
      const { data, error } = await getStatusPlatformEdenClient().api[
        "status-platform"
      ].list.get();
      if (error) {
        showToast("Falha ao buscar plataformas", "error");
      } else {
        setPlatforms(data ?? []);
      }
      if (useLoading) setIsLoading(false);
    },
    [showToast],
  );

  useEffect(() => {
    fetchPlatforms(true);
    const interval = setInterval(() => fetchPlatforms(false), 4000);
    return () => clearInterval(interval);
  }, [fetchPlatforms]);

  const refresh = useCallback(async () => {
    setIsRefreshing(true);
    const { error } = await getStatusPlatformEdenClient().api[
      "status-platform"
    ].refresh.post();
    if (error) showToast("Falha ao atualizar", "error");
    else await fetchPlatforms(false);
    setIsRefreshing(false);
  }, [fetchPlatforms, showToast]);

  const lastChecked = platforms
    .map((p) => p.lastCheckedAt)
    .filter((d): d is Date | string => d !== null)
    .map((d) => new Date(d).getTime())
    .reduce((a, b) => Math.max(a, b), 0);

  const openCreateModal = useCallback(() => {
    setEditingPlatform(undefined);
    setIsFormModalOpen(true);
  }, []);

  const openEditModal = useCallback((platform: PlatformFormValues) => {
    setEditingPlatform(platform);
    setIsFormModalOpen(true);
  }, []);

  return (
    <div className="flex flex-col gap-4 p-3">
      <PlatformFormModal
        onClose={() => setIsFormModalOpen(false)}
        onSaved={() => fetchPlatforms(true)}
        isOpen={isFormModalOpen}
        platform={editingPlatform}
      />

      <HistoryModal
        isOpen={Boolean(historyPlatform)}
        onClose={() => setHistoryPlatform(undefined)}
        platformId={historyPlatform?.id}
        platformName={historyPlatform?.name}
        platformUrl={historyPlatform?.url}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <IconButton
            onClick={() => globalDrawer.setIsOpen(true)}
            aria-label="Abrir menu"
          >
            <Bars3Icon className="size-5" />
          </IconButton>
          <h1 className="text-xl">Status das plataformas</h1>
        </div>
        <div className="flex items-center gap-2">
          {lastChecked > 0 && (
            <span className="text-xs text-mist-400">
              Última verificação: {new Date(lastChecked).toLocaleString("pt-BR")}
            </span>
          )}
        <Button
          variant="secondary"
          isLoading={isRefreshing}
          onClick={refresh}
        >
          <ArrowPathIcon className="size-4.5" />
          <span>Atualizar</span>
        </Button>
          <Button aria-label="Adicionar plataforma" onClick={openCreateModal}>
            <PlusIcon className="size-4.5" />
            <span className="
              hidden
              sm:inline
            ">Adicionar plataforma</span>
          </Button>
        </div>
      </div>
      {isLoading ? (
        <div className="
          grid grid-cols-1 gap-2
          sm:grid-cols-2
          lg:grid-cols-3
        ">
          {Array.from({ length: 6 }).map((_, index) => (
            <CardSkeleton key={index} />
          ))}
        </div>
      ) : platforms.length === 0 ? (
        <div className="flex flex-col items-center gap-2 py-16 text-center">
          <ServerStackIcon className="size-10 text-mist-500" />
          <p className="text-mist-200">Nenhuma plataforma cadastrada ainda</p>
          <p className="text-sm text-mist-400">
            Adicione uma plataforma para acompanhar o status dela aqui.
          </p>
          <Button className="mt-2" onClick={openCreateModal}>
            <PlusIcon className="size-4.5" />
            <span>Adicionar plataforma</span>
          </Button>
        </div>
      ) : (
        <div className="
          grid stagger-in grid-cols-1 gap-2
          sm:grid-cols-2
          lg:grid-cols-3
        ">
          {platforms
            .slice()
            .sort((a, b) =>
              a.name.localeCompare(b.name, "pt-BR", {
                sensitivity: "base",
                numeric: true,
              }),
            )
            .map((platform) => (
            <Card
              key={platform.id}
              id={platform.id}
              name={platform.name}
              url={platform.url}
              type={platform.type}
              ignoreSsl={platform.ignoreSsl}
              status={platform.status}
              problemDescription={platform.problemDescription}
              onDeleted={() => fetchPlatforms(true)}
              onEdit={() => openEditModal(platform)}
              onOpenHistory={() =>
                setHistoryPlatform({
                  id: platform.id,
                  name: platform.name,
                  url: platform.url,
                })
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}

export const statusPlatformDashboard: DashboardData = {
  id: "status-platform",
  content: StatusPlatformDashboard,
  icon: ShieldCheckIcon,
  name: "Status das plataformas",
};
