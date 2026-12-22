// K-B.D — logica dentro dele mesmo.
// Pega fala/digitacao, vira prompt, monta a logica e organiza os
// dados em pares pergunta/resposta para o ktp treinar e testar.
// Nao guarda pesos (alfa) e nao treina (ktp).
(function (raiz) {
  "use strict";
  function limpar(texto) {
    return String(texto || "").replace(/\s+/g, " ").trim();
  }
  function virarPrompt(entrada) {
    var texto = limpar(entrada && entrada.texto);
    return {
      ok: !!texto,
      prompt: texto,
      origem: (entrada && entrada.origem) || "digitacao",
      ia: (entrada && entrada.ia) || null
    };
  }
  function virarDado(par) {
    var pergunta = limpar(par && par.pergunta);
    var resposta = limpar(par && par.resposta);
    if (!pergunta || !resposta) return { ok: false, motivo: "par incompleto" };
    return { ok: true, dado: { pergunta: pergunta, resposta: resposta } };
  }
  function paraJsonl(dados) {
    return (dados || [])
      .map(virarDado)
      .filter(function (r) { return r.ok; })
      .map(function (r) { return JSON.stringify(r.dado); })
      .join("\n");
  }
  var api = { virarPrompt: virarPrompt, virarDado: virarDado, paraJsonl: paraJsonl };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  raiz.KorvilLogicaKbd = api;
})(typeof window !== "undefined" ? window : globalThis);
