/* =====================================================================
   KBD — LÓGICAS E MEMÓRIA / DADOS
   ---------------------------------------------------------------------
   FONTE (repositório-fonte): korvil-app/kbd — K-B.D / KBD, o Engenheiro.
   DESTINO NO REPO (pasta nova): kbd/logicas-memoria/kbd-logicas.js
   EXTRAÍDO/ADAPTADO DE: multi-cameras.html (v17) — funções roleFor(),
   roleName(), devName(), a estratégia em passos de startLocal(),
   as regras de tentativa de healCam() e o registro da sala
   (peersKnown, meetPeer, forgetPeer, diretor).
   FOCO DESTE MÓDULO: LÓGICAS e MEMÓRIA/DADOS — monta o passo a passo
   lógico das tarefas, guarda o aprendizado e os dados (Supabase/SQL)
   e passa a lógica pronta para o KOR criar.
   ---------------------------------------------------------------------
   ÂNCORAS — quem chama este módulo:
     - kai-ideias.js → Kai.pedirLogica(ideia) — a ideia melhorada do
       Kai chega aqui e vira passo a passo.
     - multi-cameras.html (arquivo das câmeras): roleFor() decide qual
       câmera é de qual IA; startLocal() segue passos; healCam() tenta
       religar; a sala registra quem entrou e quem saiu.
     - index.html do kbd: painel total do K-B.D (abrir o index do repo
       mostra o KBD inteiro; abrir no projeto final mostra adaptado).
   ÂNCORAS — quem este módulo chama:
     - kor-criacoes.js → KOR.criarComLogica(logica) — a lógica pronta
       vai para o KOR criar e renderizar.
     - kai-ideias.js → Kai.registrar() — o KBD avisa o Kai do progresso.
   REGRA: nada aqui apaga ou troca nada que já existe. Este arquivo só
   ADICIONA: tudo que for feito agora já vai aparecendo no arquivo das
   câmeras e já vai sendo colocado dentro de cada repositório, nas
   funções de cada um, criando pastas novas e organizando.
   ===================================================================== */
(function(){
"use strict";

var KBD = {};

/* ---------- regras — adaptado de roleFor/roleName/devName ---------- */
/* Cada câmera é de UMA IA, e cada IA só aparece com a SUA câmera:
   celular → K-A.I (Kai) · webcam USB → K-B.D (KBD) · notebook → K-O.R
   (Core). A regra é a mesma do arquivo das câmeras, só organizada
   aqui, no lugar das lógicas. */
KBD.regraDaCamera = function(rotulo, indice, tipoAparelho){
  var l = (rotulo || "").toLowerCase();
  if (tipoAparelho === "celular") {
    /* Frontal e traseira são do mesmo aparelho (celular) = as duas do K-A.I */
    return { papel: "kai", nome: "K-A.I" };
  }
  if (/usb|webcam|external|externa|logitech|brio|hd pro|c920|c922|integrated camera 2/.test(l))
    return { papel: "kbd", nome: "K-B.D" };
  if (/integrated|built.?in|facetime|interna|hd camera|notebook|laptop/.test(l))
    return { papel: "kor", nome: "K-O.R" };
  /* Sem nome claro: a 1ª do computador é a do notebook (K-O.R), a 2ª é
     a USB (K-B.D); da 3ª em diante não ganha selo de IA nenhuma. */
  if (indice === 0) return { papel: "kor", nome: "K-O.R" };
  if (indice === 1) return { papel: "kbd", nome: "K-B.D" };
  return { papel: "extra", nome: "Aparelho" };
};

KBD.nomeDoPapel = function(papel){
  return papel === "kai" ? "K-A.I · Kai"
    : papel === "kbd" ? "K-B.D · KBD"
    : papel === "kor" ? "K-O.R · Core" : "Aparelho";
};

KBD.nomeDoAparelho = function(papel){
  return papel === "kai" ? "Câmera do celular"
    : papel === "kbd" ? "Webcam USB"
    : papel === "kor" ? "Câmera do notebook" : "Câmera conectada";
};

/* ---------- passo a passo lógico das tarefas ----------------------- */
/* Monta o passo a passo lógico de uma tarefa: cada passo diz o que
   fazer, quem faz (Kai, KBD ou KOR) e em que estado está. */
KBD.montarPassoAPasso = function(ideiaOuTarefa){
  var texto = (ideiaOuTarefa && ideiaOuTarefa.melhorada)
    || (ideiaOuTarefa && ideiaOuTarefa.texto)
    || String(ideiaOuTarefa || "");
  var logica = {
    id: "logica-" + Date.now().toString(36),
    tarefa: texto,
    quando: new Date().toISOString(),
    passos: [
      { ordem: 1, acao: "Entender a ideia e o objetivo", responsavel: "Kai", estado: "pronto" },
      { ordem: 2, acao: "Montar a lógica e as regras do que fazer", responsavel: "KBD", estado: "pronto" },
      { ordem: 3, acao: "Guardar o aprendizado e os dados", responsavel: "KBD", estado: "pronto" },
      { ordem: 4, acao: "Criar e renderizar o resultado", responsavel: "KOR", estado: "aguardando" },
      { ordem: 5, acao: "Mostrar ao criador e confirmar", responsavel: "Kai", estado: "aguardando" }
    ]
  };
  return logica;
};

/* Fluxo completo Kai → KBD → KOR: recebe a ideia, monta a lógica,
   guarda o aprendizado e passa a lógica pronta para o KOR criar. */
KBD.executarFluxo = function(ideia){
  var logica = KBD.montarPassoAPasso(ideia);
  KBD.guardarAprendizado({ tipo: "fluxo", tarefa: logica.tarefa, logicaId: logica.id });
  return KBD.passarParaKOR(logica);
};

/* Passa a lógica pronta para o KOR criar. Se o KOR não estiver
   carregado nesta página, devolve a lógica para quem chamou. */
KBD.passarParaKOR = function(logica){
  if (typeof window !== "undefined" && window.KOR && window.KOR.criarComLogica) {
    return window.KOR.criarComLogica(logica);
  }
  return { logica: logica, aviso: "KOR ainda não carregado nesta página; lógica pronta e guardada." };
};

/* ---------- regras de tentativa — adaptado de healCam() ------------- */
/* Tentar de novo, com espera curta, do jeito simples primeiro e só
   depois do jeito exato — sem travar nada se falhar. */
KBD.regrasDeTentativa = {
  esperaEntreTentativasMs: 700,
  tentativasMaximas: 3,
  ordem: ["jeito-simples", "jeito-exato", "jeito-simples-de-novo"]
};

KBD.tentarNovamente = function(tentar, aoDesistir){
  var tentativas = 0;
  function umaVez(){
    tentativas++;
    var ok = false;
    try { ok = tentar(tentativas); } catch (e) { ok = false; }
    if (ok) return true;
    if (tentativas < KBD.regrasDeTentativa.tentativasMaximas) {
      setTimeout(umaVez, KBD.regrasDeTentativa.esperaEntreTentativasMs);
    } else if (typeof aoDesistir === "function") {
      aoDesistir();
    }
    return false;
  }
  return umaVez();
};

/* ---------- memória / dados — aprendizado guardado + SQL ------------ */
KBD.memoria = {
  chave: "kbd-memoria-aprendizados",

  carregar: function(){
    try {
      var raw = (typeof localStorage !== "undefined")
        ? localStorage.getItem(KBD.memoria.chave) : null;
      return raw ? JSON.parse(raw) : [];
    } catch (e) { return []; }
  },

  salvar: function(lista){
    try {
      if (typeof localStorage !== "undefined")
        localStorage.setItem(KBD.memoria.chave, JSON.stringify(lista));
    } catch (e) {}
  },

  listar: function(){ return KBD.memoria.carregar(); }
};

/* Guarda o aprendizado: o que foi feito, o que deu certo, o que
   aprendeu — para as IAs melhorarem sozinhas, sem repetir erro. */
KBD.guardarAprendizado = function(registro){
  var lista = KBD.memoria.carregar();
  lista.push({
    quando: new Date().toISOString(),
    tipo: registro.tipo || "geral",
    tarefa: registro.tarefa || "",
    detalhe: registro.detalhe || "",
    logicaId: registro.logicaId || null
  });
  if (lista.length > 500) lista = lista.slice(-500);
  KBD.memoria.salvar(lista);
  return lista.length;
};

/* Gera o SQL pronto (Supabase/SQL) para guardar o aprendizado no
   banco de dados do KBD — a mesma estrutura que o K-B.D usa no
   Supabase. O SQL vai para o arquivo logica.sql na Forja. */
KBD.sqlPara = function(registro){
  function esc(v){ return String(v == null ? "" : v).replace(/'/g, "''"); }
  return "INSERT INTO aprendizados (quando, tipo, tarefa, detalhe, logica_id) VALUES (" +
    "'" + esc(registro.quando || new Date().toISOString()) + "', " +
    "'" + esc(registro.tipo || "geral") + "', " +
    "'" + esc(registro.tarefa || "") + "', " +
    "'" + esc(registro.detalhe || "") + "', " +
    "'" + esc(registro.logicaId || "") + "');";
};

/* ---------- sala: quem está conectado — adaptado do diretor --------- */
/* Registro simples de quem entrou na sala (sem vídeo aqui: a sala é
   conexão, o vídeo é do KOR). */
KBD.sala = { conhecidos: {} };

KBD.sala.entrou = function(idAparelho){
  KBD.sala.conhecidos[idAparelho] = { entrouEm: new Date().toISOString() };
  return Object.keys(KBD.sala.conhecidos);
};

KBD.sala.saiu = function(idAparelho){
  delete KBD.sala.conhecidos[idAparelho];
  return Object.keys(KBD.sala.conhecidos);
};

if (typeof window !== "undefined") window.KBD = KBD;
if (typeof module !== "undefined" && module.exports) module.exports = KBD;
})();
