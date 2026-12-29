import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const path = "queen-disco/comprar/index.html";
const html = readFileSync(path, "utf8");
const match = html.match(/<script>([\s\S]*?)<\/script>/i);

assert.ok(match, "Debe existir el script del carrito");
new Function(match[1]);

for (const text of [
  "VERSIÓN DEMO CLIENTE.",
  'data-add="general"',
  'data-add="preferencial"',
  'id="cart-items"',
  'id="cart-total"',
  'id="demo-form"',
  "No se creó una orden",
  "current + quantity > 8",
  'class="brand" href="../"',
  '<a href="../../">La Turca · Inicio'
]) {
  assert.ok(html.includes(text), `Falta requisito: ${text}`);
}

assert.doesNotMatch(
  html,
  /\b(fetch|XMLHttpRequest|localStorage|sessionStorage|indexedDB)\b/,
  "La demo no debe enviar ni persistir información"
);

console.log("Queen Disco demo: checks estáticos y sintaxis JavaScript OK.");
