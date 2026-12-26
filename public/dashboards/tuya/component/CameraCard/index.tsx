import React, { useEffect, useRef, useState } from "react";

import { VideoCameraIcon } from "@heroicons/react/24/outline";

import { getCamerasEdenClient } from "../CameraPage/device/client";
import { LiveVideo } from "../CameraPage/LiveVideo";

export function CameraCard({
  name,
  online,
  onOpen,
}: {
  name: string;
  online?: boolean;
  onOpen: () => void;
}) {
  const [isLoaded, setIsLoaded] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  // Linked to a device: stream and poster go straight to our own go2rtc, not Frigate's.
  const [deviceId, setDeviceId] = useState<string | null>(null);

  useEffect(() => {
    getCamerasEdenClient()
      .api.cameras.devices["by-frigate"]({ name })
      .get()
      .then(({ data }) => setDeviceId(data?.id ?? null))
      .catch(() => setDeviceId(null));
  }, [name]);

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={name}
      className="
        relative block aspect-video cursor-pointer overflow-hidden rounded-md
      "
    >
      <div
        aria-hidden
        className={`
          absolute inset-0 flex animate-pulse items-center justify-center
          bg-gray-800 text-mist-500 transition-opacity duration-300
          ${isLoaded ? "opacity-0" : "opacity-100"}
        `}
      >
        <VideoCameraIcon className="size-10" />
      </div>
      <LiveVideo
        videoRef={video}
        src={deviceId ? `/api/cameras/devices/${deviceId}/stream` : `/api/frigate/cameras/${name}/stream`}
        poster={deviceId ? `/api/cameras/devices/${deviceId}/snapshot.jpg` : `/api/frigate/cameras/${name}/latest.jpg`}
        autoPlay
        muted
        playsInline
        onLoadedData={() => setIsLoaded(true)}
        className={`
          relative size-full object-cover transition-opacity duration-300
          ${isLoaded ? "opacity-100" : "opacity-0"}
        `}
      />
      {online !== undefined && (
        <span
          role="status"
          aria-label={online ? "Câmera conectada" : "Câmera sem sinal"}
          className={`
            absolute top-2 right-2 size-2.5 rounded-full
            ${online ? "bg-green-500" : "bg-red-500"}
          `}
        />
      )}
    </button>
  );
}
