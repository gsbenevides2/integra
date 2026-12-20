import React, { useCallback, useEffect, useState } from "react";

import { Drawer } from "@public/components/Drawer";
import { useToast } from "@public/components/Toast";

import { getTuyaEdenClient } from "../client";
import type { Device, DeviceCommand, DeviceState } from "../types";
import { DeviceDrawerContent } from "./DeviceDrawerContent";

/**
 * A Tuya device's own drawer, for dashboards other than Tuya's (the network topology
 * opens it in place instead of sending the user to another page).
 */
export function TuyaDeviceDrawer({ deviceId, onClose }: { deviceId: string | null; onClose: () => void }) {
  const { showToast } = useToast();
  const [device, setDevice] = useState<Device | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    if (!deviceId) return setDevice(null);
    const { data } = await getTuyaEdenClient().api.tuya.devices.get({ query: { includeHidden: "true" } });
    setDevice(((data ?? []) as unknown as Device[]).find((d) => d.id === deviceId) ?? null);
  }, [deviceId]);
  useEffect(() => {
    load();
  }, [load]);

  const send = async (command: DeviceCommand) => {
    if (!device) return;
    const previous = device.state;
    setDevice({ ...device, state: { ...previous, ...(command as Partial<DeviceState>) } });
    setBusy(true);
    const { data, error } = await getTuyaEdenClient().api.tuya.devices({ id: device.id }).command.post(command);
    setBusy(false);
    if (error || !data) {
      setDevice((d) => d && { ...d, state: previous });
      showToast(`Falha ao comandar "${device.name}"`, "error");
      return;
    }
    setDevice((d) => d && { ...d, state: data as unknown as DeviceState });
  };

  return (
    <Drawer isOpen={!!deviceId && !!device} onClose={onClose} enableSwipeClose title={device?.name}>
      {device && (
        <DeviceDrawerContent
          device={device}
          isBusy={busy}
          onCommand={send}
          onChanged={load}
          onDeleted={onClose}
        />
      )}
    </Drawer>
  );
}
