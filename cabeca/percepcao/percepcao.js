// percepcao de kbd (nariz, logica e dados): ponte para a cabeca do alfa,
// dono unico de cerebro/memoria/mentalidade, sem duplicar memoria.
(function (global) {
  "use strict";
  var modo = { ia: "kbd", pasta: "percepcao", dono: "alfa",
    comando: "K- alfa konector kbd percepcao K-" };
  function executar(entrada) { return { modo: modo, entrada: entrada || {}, feito: true }; }
  var api = { modo: modo, executar: executar };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.KorvilCabecaIA = global.KorvilCabecaIA || {};
  global.KorvilCabecaIA["kbd/percepcao"] = api;
})(typeof window !== "undefined" ? window : globalThis);
