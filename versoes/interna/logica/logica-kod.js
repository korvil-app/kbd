// K-B.D interna — logica na forma da linguagem KOD, diferente do exemplo.
// Dentro da logica: imagens, arquivos, nomes, palavras prontas. Vai passando.
(function (raiz, fabrica) {
  var api = fabrica();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  raiz.KorvilLogicaKod = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  var PALAVRAS_PRONTAS = ["criar", "executar", "lembrar", "treinar", "evoluir",
    "conectar", "mostrar", "organizar", "sincronizar", "automatizar"];
  var NOMES = { alfa: "ALFA", kbd: "K-B.D", ktp: "K-TP", kod: "KOD",
    konversa: "K-ONVERSA", kor: "K-O.R", kai: "K-A.I", genesis: "GENESIS" };
  // Cada coisa entra com imagem, arquivo, nome e palavras. Sem numero fixo.
  function coisa(entrada) {
    return { nome: entrada.nome, exibido: NOMES[entrada.nome] || entrada.nome,
      imagem: entrada.imagem || ("icon.svg do repo " + entrada.nome),
      arquivo: entrada.arquivo || ("index do repo " + entrada.nome),
      palavras: (entrada.palavras || []).concat(PALAVRAS_PRONTAS),
      parte: entrada.parte || "" };
  }
  var COISAS = [
    coisa({ nome: "kod", parte: "lingua linguagem primeiro" }),
    coisa({ nome: "kbd", parte: "logica dados" }),
    coisa({ nome: "ktp", parte: "treinamento teste" }),
    coisa({ nome: "alfa", parte: "cerebro memoria mentalidade" })
  ];
  // Comando KOD: K- ... K- fecha e executa, texto livre no meio.
  function lerComando(texto) {
    var m = String(texto || "").match(/K-\s*([\s\S]*?)\s*K-/i);
    if (!m) return null;
    var partes = m[1].trim().split(/\s+/).filter(Boolean);
    return { repos: partes.filter(function (p) { return NOMES[p] || COISAS.some(function (c) { return c.nome === p; }); }),
      palavras: partes.filter(function (p) { return PALAVRAS_PRONTAS.indexOf(p) >= 0; }),
      livre: m[1].trim() };
  }
  // Logica vira pares pergunta/resposta para o treinador, ja com imagem/arquivo/nome.
  function gerarPares(coisas) {
    var lista = coisas || COISAS, pares = [];
    lista.forEach(function (c) {
      pares.push({ pergunta: "Qual a parte de " + c.exibido + "?",
        resposta: c.parte, imagem: c.imagem, arquivo: c.arquivo, nome: c.nome });
      c.palavras.forEach(function (p) {
        pares.push({ pergunta: "K- " + c.nome + " " + p + " K-",
          resposta: c.exibido + " " + p + " pela logica KOD, passando para o treinador K-TP.",
          imagem: c.imagem, arquivo: c.arquivo, nome: c.nome });
      });
    });
    return pares;
  }
  function passarParaTreinador(coisas) {
    return { de: "kbd", para: "ktp", forma: "linguagem kod",
      coisas: coisas || COISAS, pares: gerarPares(coisas) };
  }
  return { palavrasProntas: PALAVRAS_PRONTAS, nomes: NOMES, coisas: COISAS,
    coisa: coisa, lerComando: lerComando, gerarPares: gerarPares,
    passarParaTreinador: passarParaTreinador };
});
