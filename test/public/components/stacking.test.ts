import { Glob } from "bun";
import { expect, test } from "bun:test";

// Stacking order of every full-screen overlay (Tailwind z-* class). A dialog opened from
// another must sit above it: same z-index means the later DOM node wins, which hid the
// confirmation behind the camera network modal.
const LAYERS: Record<string, number> = {
  "public/components/Drawer.tsx": 40,
  "public/components/Modal.tsx": 50,
  "public/components/StatusHistory/index.tsx": 50, // its own modal; never opens a Confirm below it
  "public/components/Confirm.tsx": 60,
  "public/components/Toast.tsx": 100,
};

const OVERLAY = /fixed\s+inset-0\s+z-(\d+)\b/g;

async function overlays() {
  const found: Record<string, number[]> = {};
  for await (const file of new Glob("public/**/*.tsx").scan(".")) {
    const zs = [...(await Bun.file(file).text()).matchAll(OVERLAY)].map((m) => Number(m[1]));
    if (zs.length) found[file] = zs;
  }
  return found;
}

test("every full-screen overlay is registered with its z-index", async () => {
  const found = await overlays();
  // Overlays that are not dialogs (click-away catchers) are fine below the drawer.
  const dialogs = Object.fromEntries(Object.entries(found).filter(([, zs]) => zs.some((z) => z >= 40)));
  for (const [file, zs] of Object.entries(dialogs)) {
    expect(LAYERS[file], `${file} is a new overlay: add it to LAYERS (and pick a z above what opens it)`).toBeDefined();
    expect(zs).toEqual([LAYERS[file]!]);
  }
});

test("a dialog that opens from another one is stacked above it", () => {
  const z = (f: string) => LAYERS[`public/components/${f}`]!;
  expect(z("Modal.tsx")).toBeGreaterThan(z("Drawer.tsx")); // modal opened from a drawer
  expect(z("Confirm.tsx")).toBeGreaterThan(z("Modal.tsx")); // confirm opened from a modal
  expect(z("Confirm.tsx")).toBeGreaterThan(z("Drawer.tsx"));
  expect(z("Toast.tsx")).toBeGreaterThan(z("Confirm.tsx")); // toasts stay readable over everything
});
