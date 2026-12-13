# Cameras (Xiongmai / iCSee)

`server/modules/cameras` monitors the Xiongmai-based (iCSee/XMEye, "Sofia" firmware) IP cameras on the LAN.

## Discovery (no password)

`discoverCameras()` (`service/discovery.ts`) binds UDP **34569** and broadcasts the DVRIP search probe (msgId 1530, hex `ff00000000000000000000000000fa0500000000`) to `255.255.255.255:34569`, then collects replies for ~4 s. Each reply is a 20-byte DVRIP header followed by a JSON `NetWork.NetCommon` (`HostIP`/`GateWay`/`Submask` as little-endian hex, `MAC`, `HostName`, `SN`, `Version`, `BuildDate`). Every network interface of a camera answers on its own, several times, so replies are grouped by `HostName` and deduplicated by MAC.

`scanCameras()` (`service/network.ts`) matches each answering MAC against the TP-Link registry (`tp_link_center.interfaces`). Every other interface registered under the same TP-Link device that did **not** answer is reported as silent.

- `GET /api/cameras/discovery`: runs a scan and returns the result. The **Rede das câmeras** dashboard shows it.
- Cron `cameras.interfaces` (`3/5 * * * *`): runs a scan and sends a Gotify message once when a registered interface stops answering while the camera still answers through another one (e.g. the cable failed and it fell back to Wi-Fi), and once when it answers again. State lives in Redis (`cameras:silent-interfaces`). A camera that does not answer at all is left to the reserved-IP alert of the TP-Link module.

Register both interfaces of each camera (cable and Wi-Fi, with their MACs) under one TP-Link device so the fallback can be detected.

## Network requirement: the container must be on the cameras' LAN

The cameras send their replies **as broadcasts to port 34569**, not back to the sender, and binding any other port receives nothing. Verified on the server on 2026-12-13 with a throwaway container from the same image:

| Container network | Replies received |
| --- | --- |
| `nova` (Docker bridge, current deployment) | 0 |
| `network_mode: host` | 22 |

So with the current deployment the scan returns an empty list and the cron never alerts (it does not fail either). To make it work, pick one:

1. **`network_mode: host`** (simplest, tested). Remove `networks:` from the service and add `network_mode: host`. `DATABASE_URL`/`REDIS_URL` already use the host IP, so they keep working. Traefik reaches Integra through the `nova` alias `integra.local:3000`, so its `dynamic/integra.yaml` must point to `http://192.168.0.3:3000` (port 3000 is free on the host). `extra_hosts` keeps working.
2. **A second, macvlan network** on the LAN interface, attached next to `nova`. The container gets its own LAN IP and receives broadcasts while keeping the `integra.local` alias. More host configuration, and the host itself cannot reach a macvlan IP without an extra shim interface. Not tested.

Changing the deployment is a manual step on the server; nothing in this repository applies it.
