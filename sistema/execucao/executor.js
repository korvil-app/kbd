// Executor do K-B.D: transforma comando em ação no foco (lógica, dados e banco de dados)
const TAREFAS = ["organizar dados", "criar tabela", "corrigir erro de lógica"];
async function executar(comando, dados = {}){
  if (!TAREFAS.includes(comando)) return {ok:false, motivo:'comando fora do foco; chamar a IA dona'};
  return {ok:true, comando, dados, quando:new Date().toISOString()};
}
if (typeof module !== 'undefined') module.exports = {executar, TAREFAS};
