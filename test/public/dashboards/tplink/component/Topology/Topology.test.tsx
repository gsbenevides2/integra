import React from "react";

import { Topology } from "@public/dashboards/tplink/component/Topology";
import { buildTopology, findTuyaDevice } from "@public/dashboards/tplink/component/Topology/buildTopology";
import { layoutTree } from "@public/dashboards/tplink/component/Topology/layoutTree";

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, test } from "bun:test";

afterEach(cleanup);

const dev = (id: string, type: "router" | "client", isController: boolean, ...macs: string[]) => ({
  id, name: `n-${id}`, type, isController, interfaces: macs.map((mac) => ({ mac })),
});
const on = (mac: string, routerInterface: string, parentMac = "", link = "", name = "x") => ({
  mac, ip: "10.0.0.9", name, routerInterface, parentMac, link,
});
const wan = { wanIp: "1.1.1.1", connectionStatus: "Connected" };
const devices = [
  dev("ctl", "router", true, "aa:00"),
  dev("ag", "router", false, "aa:01"),
  dev("c1", "client", false, "aa:02", "aa:03"), // two interfaces, still one node
  dev("c2", "client", false),
  dev("c3", "client", false, "aa:04"),
];
const online = [
  on("AA:01", "Wi-Fi", "AA:00", "Sinal 86%"),
  on("AA:03", "Wifi 5 GHz", "AA:01", "Sinal 4/5"), // on the agent
  on("AA:04", "Cabeada", "AA:00", "1000 Mbps"), // on the controller
  on("ff:ff", "Wifi 2.4 GHz", "ZZ:ZZ", "", "Phone"), // unknown parent -> controller
];
const byId = (t: ReturnType<typeof buildTopology>) => Object.fromEntries(t.nodes.map((n) => [n.id, n]));
const edge = (t: ReturnType<typeof buildTopology>, to: string) => t.edges.find((e) => e.to === to)!;

describe("buildTopology", () => {
  test("one node per device, linked to the node it hangs from (no interface blocks)", () => {
    const t = buildTopology(devices, online, wan);
    const n = byId(t);
    expect(t.nodes.length).toBe(7);
    expect(t.nodes.every((x) => ["internet", "router", "client"].includes(x.kind))).toBe(true);
    expect(n.internet!.ip).toBe("1.1.1.1");
    expect(n.ag!.via).toBe("Wi-Fi · Sinal 86%");
    expect(n.ag!.ip).toBe("10.0.0.9");
    expect(edge(t, "ag").from).toBe("controller");
    expect(edge(t, "c1").from).toBe("ag");
    expect(n.c1!.via).toBe("Wifi 5 GHz · Sinal 4/5");
    expect(edge(t, "c3").from).toBe("controller");
    expect(edge(t, "mac:ff:ff").from).toBe("controller");
    expect(n.c2!.via).toBe("Desconectado");
    expect(edge(t, "c2").online).toBe(false);
    expect(edge(t, "controller").from).toBe("internet");
  });

  test("an agent behind another agent gets a deeper column", () => {
    const t = buildTopology(
      [dev("ctl", "router", true, "aa:00"), dev("a1", "router", false, "aa:01"), dev("a2", "router", false, "aa:02")],
      [on("AA:01", "Wi-Fi", "AA:00"), on("AA:02", "Cabeada", "AA:01")],
      wan,
    );
    expect(edge(t, "a2").from).toBe("a1");
    expect(t.nodes.map((n) => n.id)).toEqual(["internet", "controller", "a1", "a2"]); // parents before children
  });

  test("bad data (agents pointing at each other or at themselves) falls back to the controller", () => {
    const t = buildTopology(
      [dev("ctl", "router", true, "aa:00"), dev("a1", "router", false, "aa:01"), dev("a2", "router", false, "aa:02"), dev("a3", "router", false, "aa:03")],
      [on("AA:01", "Wi-Fi", "AA:02"), on("AA:02", "Wi-Fi", "AA:01"), on("AA:03", "Wi-Fi", "AA:03")],
      wan,
    );
    expect(t.nodes.length).toBe(5);
    for (const id of ["a1", "a2", "a3"]) expect(edge(t, id).from).toBe("controller");
  });

  test("works with no data: placeholder router, internet offline, offline agent without detail", () => {
    const t = buildTopology([], [], null);
    expect(t.nodes.map((n) => n.label).sort()).toEqual(["Internet", "Roteador"]);
    expect(byId(t).internet!.online).toBe(false);
    const off = buildTopology([dev("ag", "router", false, "aa:01")], [], wan);
    expect(byId(off).ag!.online).toBe(false);
    expect(byId(off).ag!.via).toBe("Desconectado");
  });

  test("old checks stored the band twice (\"2.4GHz GHz\"): shown once", () => {
    const t = buildTopology([], [on("aa:aa", "Wifi 2.4GHz GHz no Canal 1")], wan);
    expect(t.nodes.find((n) => n.kind === "client")!.via).toBe("Wifi 2.4GHz");
  });

  test("the channel is left to the card: only the band is shown on the map", () => {
    const t = buildTopology([], [on("aa:aa", "Wifi 5 GHz no Canal 36", "", "Sinal 3/5")], wan);
    expect(t.nodes.find((n) => n.kind === "client")!.via).toBe("Wifi 5 GHz · Sinal 3/5");
    const none = buildTopology([], [{ mac: "aa:aa", ip: "", name: "N", routerInterface: "", parentMac: null, link: null }], wan);
    const c = none.nodes.find((n) => n.kind === "client")!;
    expect(c.via).toBeUndefined();
    expect(c.ip).toBeUndefined();
  });

  test("an unregistered device takes its Tuya name by MAC, ignoring the MAC format", () => {
    const t = buildTopology(
      [],
      [on("11:22:33:44:55:66", "Wifi", "", "", "esp-1234"), on("aa:aa:aa:aa:aa:aa", "Wifi", "", "", "other")],
      wan,
      [{ id: "t1", name: "Lâmpada Tuya", mac: "112233445566" }],
    );
    expect(t.nodes.filter((n) => n.kind === "client").map((n) => n.label).sort()).toEqual(["Lâmpada Tuya", "other"]);
    const lamp = t.nodes.find((n) => n.label === "Lâmpada Tuya")!;
    expect(lamp.tuya).toBe(true);

  });

  test("the controller shows its IP like everyone else (when the router reports it)", () => {
    const t = buildTopology([dev("ctl", "router", true, "aa:00")], [on("AA:00", "Roteador")], wan);
    expect(byId(t).controller!.ip).toBe("10.0.0.9");
    expect(byId(buildTopology([dev("ctl", "router", true, "aa:00")], [], wan)).controller!.ip).toBeUndefined();
  });

  test("a registered device carries the icon picked for it", () => {
    const t = buildTopology(
      [{ ...dev("ctl", "router", true, "aa:00"), icon: "home" }, { ...dev("ag", "router", false, "aa:01"), icon: "tv" }, { ...dev("c1", "client", false), icon: "lamp" }],
      [on("AA:01", "Wi-Fi", "AA:00")],
      wan,
    );
    expect(byId(t).controller!.icon).toBe("home");
    expect(byId(t).ag!.icon).toBe("tv");
    expect(byId(t).c1!.icon).toBe("lamp");
  });

  test("a registered device is tied to Tuya by any of its MACs", () => {
    const t = buildTopology(devices, online, wan, [{ id: "t9", name: "Tuya", mac: "AA03" }]);
    expect(byId(t).c1!.tuya).toBe(true);
    expect(byId(t).c1!.deviceId).toBe("c1");
    expect(findTuyaDevice(["zz", undefined, "aa:03"], [{ id: "t9", name: "Tuya", mac: "AA03" }])?.id).toBe("t9");
    expect(findTuyaDevice([undefined], [])).toBeUndefined();
  });

  test("online clients come before offline ones, grouped by connection", () => {
    const t = buildTopology(
      [dev("c2", "client", false), dev("c1", "client", false, "aa:02"), dev("c3", "client", false, "aa:03")],
      [on("AA:02", "Wifi"), on("AA:03", "Cabeada")],
      wan,
    );
    const order = t.nodes.filter((n) => n.kind === "client").map((n) => n.id);
    expect(order).toEqual(["c3", "c1", "c2"]);
  });
});

describe("layoutTree", () => {
  test("clients share the last column, routers sit in the middle of their children", () => {
    const t = buildTopology(devices, online, wan);
    const c = layoutTree(t);
    expect(c.get("controller")!.column).toBe(1);
    expect(c.get("ag")!.column).toBe(2);
    expect(c.get("c1")!.column).toBe(3);
    expect(c.get("c3")!.column).toBe(3);
    expect(c.get("ag")!.row).toBe(c.get("c1")!.row);
    expect(c.get("internet")!.row).toBe(c.get("controller")!.row);
    expect(new Set(t.nodes.filter((x) => x.kind === "client").map((x) => c.get(x.id)!.row)).size).toBe(4);
  });

  test("an agent behind another agent gets a deeper column", () => {
    const t = buildTopology(
      [dev("ctl", "router", true, "aa:00"), dev("a1", "router", false, "aa:01"), dev("a2", "router", false, "aa:02")],
      [on("AA:01", "Wi-Fi", "AA:00"), on("AA:02", "Cabeada", "AA:01")],
      wan,
    );
    const c = layoutTree(t);
    expect(c.get("a2")!.column).toBe(c.get("a1")!.column + 1);
  });
});

describe("Topology", () => {
  test("renders a node per device and an edge per link, truncating long names", () => {
    const long = { ...dev("c9", "client", false, "aa:09"), name: "a-very-long-device-name-here-that-does-not-fit-the-block" };
    render(<Topology devices={[...devices, long]} onlineDevices={[...online, on("AA:09", "Cabeada", "AA:00")]} wan={wan} />);
    expect(screen.getByRole("img", { name: "Topologia da rede" })).toBeTruthy();
    expect(screen.getAllByTestId("topology-node").length).toBe(8);
    expect(screen.getAllByTestId("topology-edge").length).toBe(7);
    expect(screen.getByText("a-very-long-device-name-here-tha…")).toBeTruthy();
    expect(screen.getByText("Wifi 5 GHz · Sinal 4/5 · 10.0.0.9")).toBeTruthy();
    expect(screen.getByText("AA:03")).toBeTruthy(); // the interface the device is using
    expect(screen.getByText("aa:00")).toBeTruthy();
    // the full text stays in the tooltip
    expect(screen.getAllByText(/^Cliente: a-very-long-device-name-here-that-does-not-fit-the-block/).length).toBe(1);
  });

  test("every block has an icon, tinted by whether the device is online", () => {
    const { container } = render(<Topology devices={devices} onlineDevices={online} wan={wan} />);
    expect(container.querySelectorAll('[data-testid="topology-node"] svg').length).toBe(7);
    expect(container.querySelectorAll('[data-testid="topology-node"] svg.stroke-red-500').length).toBe(1); // c2
  });

  test("a node with no detail falls back to its kind", () => {
    render(<Topology devices={[]} onlineDevices={[]} wan={null} />);
    expect(screen.getAllByText("Roteador", { selector: "text" }).length).toBe(2);
  });

  test("clicking a registered device (mouse or keyboard) opens its card; others are not buttons", () => {
    const picked: string[] = [];
    render(<Topology devices={devices} onlineDevices={online} wan={wan} onSelect={(n) => picked.push(n.deviceId!)} />);
    fireEvent.click(screen.getByRole("button", { name: "Abrir n-c1" }));
    fireEvent.keyDown(screen.getByRole("button", { name: "Abrir n-ag" }), { key: "Enter" });
    fireEvent.keyDown(screen.getByRole("button", { name: "Abrir n-ctl" }), { key: " " });
    fireEvent.keyDown(screen.getByRole("button", { name: "Abrir n-c3" }), { key: "a" });
    expect(picked).toEqual(["c1", "ag", "ctl"]);
    expect(screen.queryByRole("button", { name: "Abrir x" })).toBeNull(); // unregistered
    expect(screen.queryByRole("button", { name: "Abrir Internet" })).toBeNull();
  });
});
