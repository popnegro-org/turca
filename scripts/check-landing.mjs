import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const html = readFileSync("index.html", "utf8");
const css = readFileSync("styles.css", "utf8");
const js = readFileSync("script.js", "utf8");

new Function(js);

for (const text of [
  '<html lang="es-AR">',
  '<title>Ana Laura Nicoletti · La Turca</title>',
  'name="description"',
  'id="inicio"',
  'href="#contacto"',
  'Propuestas y consultas',
  'id="prensa"',
  'class="press-cta"',
  'id="queen"',
  'name="twitter:card"',
  'aria-expanded="false"',
  'aria-controls="primary-nav"'
]) {
  assert.ok(html.includes(text), `Falta requisito de landing: ${text}`);
}

const jsonLdMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/i);
assert.ok(jsonLdMatch, "Falta el bloque JSON-LD");
const structuredData = JSON.parse(jsonLdMatch[1]);
assert.equal(structuredData["@context"], "https://schema.org");
assert.equal(structuredData["@type"], "Person");
assert.equal(structuredData.name, "Ana Laura Nicoletti");
assert.ok(structuredData.sameAs?.includes("https://www.instagram.com/turca_queen/"));

const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
assert.equal(ids.length, new Set(ids).size, "Hay atributos id duplicados");
const idSet = new Set(ids);
for (const [, fragment] of html.matchAll(/\shref="#([^"]+)"/g)) {
  assert.ok(idSet.has(fragment), `El enlace interno #${fragment} no tiene destino`);
}
assert.ok(idSet.has("primary-nav"), "aria-controls debe apuntar a un elemento existente");
for (const anchor of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/gi)) {
  assert.match(anchor[0], /rel="[^"]*noopener[^"]*"/i, "Los enlaces externos en nueva pestaña deben incluir noopener");
}

for (const text of [
  ":focus-visible",
  "--tap-target: 48px",
  "@media (max-width: 800px)",
  "@media (prefers-reduced-motion: reduce)"
]) {
  assert.ok(css.includes(text), `Falta requisito CSS: ${text}`);
}

for (const text of [
  'event.key === "Escape"',
  "returnFocus: true",
  'nav.classList.remove("is-open")'
]) {
  assert.ok(js.includes(text), `Falta comportamiento de navegación: ${text}`);
}

assert.doesNotMatch(html, /action="\/api\/contact"/, "No publicar un formulario sin backend implementado");
console.log("Landing: JS, JSON-LD, metadatos, enlaces internos, IDs, enlaces externos y guards de accesibilidad OK.");
