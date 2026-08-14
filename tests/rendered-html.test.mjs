import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { access } from "node:fs/promises";
import test, { before } from "node:test";
import { fileURLToPath } from "node:url";

before(async () => {
  const viteCli = fileURLToPath(
    new URL("../node_modules/vite/bin/vite.js", import.meta.url),
  );
  const projectRoot = fileURLToPath(new URL("../", import.meta.url));
  const build = spawn(process.execPath, [viteCli, "build"], {
    cwd: projectRoot,
    env: { ...process.env, NITRO_PRESET: "vercel" },
    stdio: "inherit",
  });
  const [exitCode] = await once(build, "exit");

  assert.equal(exitCode, 0, "Vercel production build should succeed");
});

async function render() {
  const workerUrl = new URL(
    "../.vercel/output/functions/__server.func/index.mjs",
    import.meta.url,
  );
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { waitUntil() {} },
  );
}

test("server-renders the G Beauty Studio landing page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<html lang="pt-BR">/i);
  assert.match(html, /Sua beleza,/);
  assert.match(html, /G Beauty Studio/);
  assert.match(html, /Agendar horário/);
  assert.match(html, /Resultados que/);
  assert.match(html, /https:\/\/wa\.me\/5543996501867\?text=/);
  assert.match(html, /https:\/\/www\.instagram\.com\/gbeauty_studio_\//);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton|Starter Project/i);
});

test("ships the brand metadata and social assets", async () => {
  const response = await render();
  const html = await response.text();

  assert.match(html, /<title>G Beauty Studio \| Beleza &amp; Transformação<\/title>/i);
  assert.match(html, /Cuidado, técnica e beleza com propósito/);
  assert.match(html, /property="og:image"/);
  assert.match(html, /\/og\.png/);
  assert.match(html, /\/favicon\.png/);

  await Promise.all([
    access(new URL("../public/og.png", import.meta.url)),
    access(new URL("../public/favicon.png", import.meta.url)),
    access(new URL("../public/brand/hero.webp", import.meta.url)),
    access(new URL("../public/brand/logo.webp", import.meta.url)),
  ]);
});
