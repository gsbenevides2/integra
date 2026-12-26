import React from "react";

import { CameraCard } from "@public/dashboards/tuya/component/CameraCard/index";

import { cleanup, fireEvent, render, waitFor } from "@testing-library/react";
import { afterEach, expect, mock, test } from "bun:test";

import { useApi } from "../../../../../helpers/dash-api";

let linked: unknown = null;
useApi({ "GET /api/cameras/devices/by-frigate/:name": () => (linked === null ? { __status: 404, body: {} } : linked) });

afterEach(() => {
  cleanup();
  linked = null;
});

test("streams the camera and opens its page on click", () => {
  const onOpen = mock(() => {});
  const { container } = render(<CameraCard name="garagem" onOpen={onOpen} />);
  expect(container.querySelector("video")!.getAttribute("src")).toBe(
    "/api/frigate/cameras/garagem/stream",
  );
  fireEvent.click(container.querySelector("button")!);
  expect(onOpen).toHaveBeenCalledTimes(1);
});

test("reveals the video once data loads and shows the online status", () => {
  const { container, getByRole, rerender } = render(
    <CameraCard name="garagem" online onOpen={() => {}} />,
  );
  const video = container.querySelector("video")!;
  expect(video.className).toContain("opacity-0");
  fireEvent(video, new Event("loadeddata"));
  expect(video.className).toContain("opacity-100");
  expect(getByRole("status").getAttribute("aria-label")).toBe("Câmera conectada");
  rerender(<CameraCard name="garagem" online={false} onOpen={() => {}} />);
  expect(getByRole("status").getAttribute("aria-label")).toBe("Câmera sem sinal");
});

test("a camera linked to a device streams from our own go2rtc instead of Frigate", async () => {
  linked = { id: "c1", name: "garagem" };
  const { container } = render(<CameraCard name="garagem" onOpen={() => {}} />);
  await waitFor(() => expect(container.querySelector("video")!.getAttribute("src")).toBe("/api/cameras/devices/c1/stream"));
});
