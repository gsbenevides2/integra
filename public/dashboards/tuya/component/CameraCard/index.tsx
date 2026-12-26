import React, { useRef, useState } from "react";

import { VideoCameraIcon } from "@heroicons/react/24/outline";

import { LiveVideo } from "../CameraPage/LiveVideo";

export function CameraCard({
  camera: { id: deviceId, name },
  online,
  onOpen,
}: {
  camera: { id: string; name: string };
  online?: boolean;
  onOpen: () => void;
}) {
  const [isLoaded, setIsLoaded] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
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
        src={`/api/cameras/devices/${deviceId}/stream`}
        poster={`/api/cameras/devices/${deviceId}/snapshot.jpg`}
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
