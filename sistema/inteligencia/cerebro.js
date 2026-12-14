// Cérebro do K-B.D — foco: lógica, dados e banco de dados
const FOCO = "lógica, dados e banco de dados";
const COMANDOS = ["organizar dados", "criar tabela", "corrigir erro de lógica"];
function pensar(pedido){
  const p = pedido.toLowerCase();
  const cmd = COMANDOS.find(c => p.includes(c.split(' ')[0]));
  return cmd ? {acao: cmd, foco: FOCO} : {acao:'perguntar', pergunta:'Quer que eu faça isso no foco de '+FOCO+'?'};
}
if (typeof module !== 'undefined') module.exports = {pensar, FOCO, COMANDOS};
