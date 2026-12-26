# syntax=docker/dockerfile:1

# package.json with the version zeroed: every PR bumps it, and the real file
# would invalidate the cached `bun install` layer on every build. bun.lock does
# not record the root version, so --frozen-lockfile still holds.
FROM oven/bun:1-alpine AS manifest
WORKDIR /app
COPY package.json ./
RUN bun -e 'const p = await Bun.file("package.json").json(); p.version = "0.0.0"; await Bun.write("package.json", JSON.stringify(p, null, 2));'

# Debian/glibc, not Alpine/musl: openvino-node's native addon only ships
# glibc builds (and so does Intel's GPU compute runtime, see docs/cameras.md).
FROM oven/bun:1-slim
WORKDIR /app
ENV NODE_ENV=production

# ffmpeg: converts the cameras' SD recordings and segments the continuous
# recording to disk. Camera object detection (OpenVINO, device "AUTO") runs on
# CPU here — the Intel GPU compute runtime isn't in Debian's own repos (it's an
# Ubuntu/Intel-repo package, "intel-opencl-icd"); wiring that up is a follow-up
# for whoever deploys this on the real Intel iGPU host, not done here (see
# docs/cameras.md). Without it "AUTO" just keeps using CPU, same as today.
RUN apt-get update && apt-get install -y --no-install-recommends ffmpeg ca-certificates curl && \
    rm -rf /var/lib/apt/lists/*

# go2rtc sidecar: pulls each camera's RTSP and re-serves it as fMP4/MSE for live view
# (replaces Frigate's own go2rtc for this). Pinned static binary, no Python/ML.
ARG GO2RTC_VERSION=v1.11.0
RUN curl -fsSL "https://github.com/AlexxIT/go2rtc/releases/download/${GO2RTC_VERSION}/go2rtc_linux_amd64.tar.gz" | tar -xzO go2rtc_linux_amd64 > /usr/local/bin/go2rtc && \
    chmod +x /usr/local/bin/go2rtc

COPY --from=manifest /app/package.json ./
COPY bun.lock bunfig.toml ./
COPY patches ./patches
# --ignore-scripts, then run openvino-node's postinstall by hand: `bun run`
# itself needs the "bun" npm package's own binary installed first (an internal
# Bun quirk unrelated to openvino-node), and there's no way to order that
# against openvino-node's postinstall within a single `bun install`.
RUN bun install --frozen-lockfile --ignore-scripts && \
    (cd node_modules/bun && node install.js) && \
    (cd node_modules/openvino-node && bun run install_runtime -- --ignore-if-exists)

# Offline Portuguese model for the assistant's "Hey Integra" wake word (~32 MB,
# not committed). Fetched before the source is copied so the layer stays cached
# until the download script changes.
COPY scripts/download-vosk-model.ts ./scripts/
RUN bun run assistant:model

# YOLOv8n ONNX for camera object detection (~13 MB, not committed), run through
# OpenVINO (openvino-node, installed above by bun install) — person/car/animal
# on motion clips, replacing Frigate's own detection.
COPY scripts/download-detection-model.ts ./scripts/
RUN bun run camera:model

# Brings the real package.json (with the version) along with the source.
COPY . .

# Frontend and server prebuilt here (RUM settings come from /client-config at
# runtime). Measured idle RSS: ~280 MB from source vs ~205 MB bundled; --smol
# made no difference. node_modules stays: vosk assets and gaxios resolve there.
# ponytail: bun build --compile still fails on public/index.html (it resolves the
# Node builds of @opentelemetry); revisit if image size matters.
RUN bun run build:web

# openvino-node's native addon doesn't bake in an rpath to its own co-located
# .so files (libopenvino.so.*, under node_modules/openvino-node/bin) — without
# this the server fails to boot at all with ERR_DLOPEN_FAILED, since detect.ts
# loads it eagerly at import time.
ENV LD_LIBRARY_PATH=/app/node_modules/openvino-node/bin

EXPOSE 3000
CMD ["bun", "dist/server/index.js"]
