// K-B.D interna — logica da conversa na linguagem KOD.
// Interpretacao e entendimento viram pares para o treinador K-TP.
// Mestres vem do kod por ponte, nada duplicado aqui.
(function (raiz, fabrica) {
  var api = fabrica();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  raiz.KorvilLogicaConversa = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  var PONTE_MESTRES = "https://korvil-app.github.io/kod/linguagem/mestres.js";
  var INTENCOES = [
    { nome:"criar", verbos:["cria","criar","faz","fazer","monta","montar"] },
    { nome:"executar", verbos:["executa","executar","roda","rodar","liga","ativar"] },
    { nome:"lembrar", verbos:["lembra","lembrar","recorda","guarda","guardar"] },
    { nome:"perguntar", verbos:["como","qual","onde","quando","porque","explica"] },
    { nome:"treinar", verbos:["treina","treinar","ensina","estuda","aprende"] },
    { nome:"conversar", verbos:["fala","falar","conversa","ouve","escuta"] }
  ];
  function limpo(t){return String(t||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");}
  // Entender: intencao + mestres acionados + o que falta perguntar.
  function entender(texto, mestresKod) {
    var t = limpo(texto);
    var intencao = INTENCOES.filter(function(i){
      return i.verbos.some(function(v){ return t.indexOf(v) >= 0; });
    }).map(function(i){ return i.nome; });
    var leitura = mestresKod ? mestresKod.ler(texto) : { palavras: t.split(/\W+/).filter(Boolean), mestres: [] };
    return { texto: texto, intencoes: intencao.length ? intencao : ["conversar"],
      mestres: leitura.mestres, palavras: leitura.palavras,
      precisaPerguntar: leitura.palavras.length < 2 };
  }
  // Logica vira par de treino ja compactado nos mestres.
  function gerarPar(entendimento, resposta) {
    return { pergunta: entendimento.texto, resposta: resposta || "",
      intencoes: entendimento.intencoes,
      mestres: entendimento.mestres.map(function(m){ return m.caminho; }),
      nome: "konversa", de: "kbd", para: "ktp" };
  }
  function passarParaTreinador(texto, resposta, mestresKod) {
    var e = entender(texto, mestresKod);
    return { de:"kbd", para:"ktp", forma:"linguagem kod mestres",
      entendimento: e, pares: [gerarPar(e, resposta)] };
  }
  return { ponteMestres: PONTE_MESTRES, intencoes: INTENCOES,
    entender: entender, gerarPar: gerarPar, passarParaTreinador: passarParaTreinador };
});
