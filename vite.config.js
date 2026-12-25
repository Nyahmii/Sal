import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Writes dist/sw.js, which saves every built file so Sal opens without a connection.
function offline() {
  let outDir = "dist";
  return {
    name: "sal-offline",
    apply: "build",
    configResolved(config) {
      outDir = join(config.root, config.build.outDir);
    },
    closeBundle() {
      const files = readdirSync(outDir, { recursive: true, withFileTypes: true })
        .filter((f) => f.isFile() && f.name !== "sw.js" && !f.name.startsWith("launch-"))
        .map((f) => relative(outDir, join(f.parentPath, f.name)).replaceAll("\\", "/"))
        .sort();
      const hash = createHash("sha256");
      files.forEach((f) => hash.update(f).update(readFileSync(join(outDir, f))));
      const cache = "sal-" + hash.digest("hex").slice(0, 12);
      writeFileSync(join(outDir, "sw.js"), `const CACHE = ${JSON.stringify(cache)};
const FILES = ${JSON.stringify(["./", ...files.map((f) => "./" + f)])};
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith("sal-") && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.mode === "navigate") {
    // Newest version when online, saved version when not.
    e.respondWith(fetch(e.request).catch(() => caches.match("./")));
    return;
  }
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request)));
});
`);
    },
  };
}

export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss(), offline()],
  server: {
    host: "0.0.0.0",
    port: 3000,
    strictPort: true,
    hmr: {
      port: 3000,
    },
  },
});
