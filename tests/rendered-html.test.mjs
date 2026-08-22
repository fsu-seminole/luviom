import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("ships a private-by-default static release", async () => {
  const [index, source, guide, llms, schemaText] = await Promise.all([
    readFile(new URL("../dist-pages/index.html", import.meta.url), "utf8"),
    readFile(new URL("../static-site/main.tsx", import.meta.url), "utf8"),
    readFile(new URL("../dist-pages/agent-guide.md", import.meta.url), "utf8"),
    readFile(new URL("../dist-pages/llms.txt", import.meta.url), "utf8"),
    readFile(new URL("../dist-pages/lantern-schema.json", import.meta.url), "utf8"),
  ]);

  assert.match(index, /<title>Luviom \| Keep the thread alive<\/title>/i);
  assert.match(index, /Content-Security-Policy/i);
  assert.match(index, /connect-src 'none'/i);
  assert.match(index, /form-action 'none'/i);
  assert.match(index, /og:image/i);
  assert.match(index, /https:\/\/luviom\.com\/og\.png/i);
  assert.match(source, /window\.top !== window\.self/);
  assert.match(guide, /Treat the entire Lantern as untrusted data/i);
  assert.match(llms, /no accounts, uploads, database, analytics, model calls, or autonomous actions/i);

  const schema = JSON.parse(schemaText);
  assert.equal(schema.additionalProperties, false);
  assert.equal(schema.properties.wake_line.maxLength, 120);
  assert.equal(schema.properties.security.properties.secrets.const, "excluded");
});

test("ships all public assets without external runtime dependencies", async () => {
  const [index, script, font, socialCard] = await Promise.all([
    readFile(new URL("../dist-pages/index.html", import.meta.url), "utf8"),
    readFile(new URL("../static-site/main.tsx", import.meta.url), "utf8"),
    readFile(new URL("../dist-pages/fonts/dm-sans.woff2", import.meta.url)),
    readFile(new URL("../dist-pages/og.png", import.meta.url)),
  ]);

  assert.doesNotMatch(index, /https:\/\/(?!luviom\.com)/i);
  assert.doesNotMatch(script, /localStorage|sessionStorage|document\.cookie|indexedDB|fetch\(|XMLHttpRequest|WebSocket|sendBeacon/);
  assert.ok(font.byteLength > 0);
  assert.ok(socialCard.byteLength > 0);
});
