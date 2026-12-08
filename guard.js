/* 404 SERVICES — guard.js
   Protección básica en el navegador: bloquea el clic derecho, los atajos para ver el código,
   copiar texto y arrastrar imágenes. Se carga en el <head> de todas las páginas.
   Ojo: esto disuade a la mayoría, pero ningún sitio web puede ocultar su código al 100 %
   (el navegador tiene que descargarlo para mostrar la página). */
(function () {
  "use strict";
  var doc = document;
  doc.documentElement.classList.add("js", "guarded");

  // los campos de texto (buscador) y la línea de comunidad del pie siguen
  // funcionando con normalidad (se pueden seleccionar y copiar)
  function isField(el) {
    return !!(el && el.closest && el.closest("input, textarea, select, [contenteditable='true'], .foot-alt"));
  }

  // clic derecho
  doc.addEventListener("contextmenu", function (e) {
    if (!isField(e.target)) e.preventDefault();
  });

  // atajos de teclado: F12, Ctrl+U (ver código), Ctrl+S (guardar), Ctrl+Shift+I/J/C (herramientas), Ctrl+P (imprimir)
  doc.addEventListener("keydown", function (e) {
    var k = (e.key || "").toLowerCase();
    var mod = e.ctrlKey || e.metaKey;
    var block =
      k === "f12" ||
      (mod && (k === "u" || k === "s" || k === "p")) ||
      (mod && e.shiftKey && (k === "i" || k === "j" || k === "c" || k === "k")) ||
      (e.metaKey && e.altKey && (k === "i" || k === "j" || k === "c" || k === "u"));
    if (block) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);

  // seleccionar, copiar y cortar texto (salvo en el buscador)
  ["selectstart", "copy", "cut"].forEach(function (type) {
    doc.addEventListener(type, function (e) {
      if (!isField(e.target)) e.preventDefault();
    });
  });

  // arrastrar imágenes y enlaces para guardarlos
  doc.addEventListener("dragstart", function (e) {
    if (!isField(e.target)) e.preventDefault();
  });

  // impedir que otra web meta esta página dentro de un iframe
  if (window.top !== window.self) {
    try { window.top.location = window.self.location; } catch (err) { doc.documentElement.style.display = "none"; }
  }
})();
