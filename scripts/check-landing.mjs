import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const html = readFileSync("index.html", "utf8");
const css = readFileSync("styles.css", "utf8");
const js = readFileSync("script.js", "utf8");

new Function(js);

for (const text of [
  '<html lang="es-AR">',
  'id="inicio"',
  'href="#contacto"',
  'Propuestas y consultas',
  'id="prensa"',
  'class="press-cta"',
  'id="queen"',
  '"@type": "Person"',
  'name="twitter:card"',
  'aria-expanded="false"',
  'aria-controls="primary-nav"'
]) {
  assert.ok(html.includes(text), `Falta requisito de landing: ${text}`);
}

for (const text of [
  ':focus-visible',
  '--tap-target: 48px',
  '@media (max-width: 800px)',
  '@media (prefers-reduced-motion: reduce)'
]) {
  assert.ok(css.includes(text), `Falta requisito CSS: ${text}`);
}

for (const text of [
  'event.key === "Escape"',
  'returnFocus: true',
  'nav.classList.remove("is-open")'
]) {
  assert.ok(js.includes(text), `Falta comportamiento de navegación: ${text}`);
}

assert.doesNotMatch(html, /action="\/api\/contact"/, "No publicar un formulario sin backend implementado");
console.log("Landing: sintaxis JavaScript, estructura, SEO, navegación y accesibilidad básica OK.");
