// Biblioteca K-B.D — funções reais e comandos combinados, sem duplicar nicho.
export const IA = {
  "repo": "kbd",
  "nome": "K-B.D",
  "nicho": "dados, pesquisa e fontes",
  "funcoes": [
    "Pesquisa profunda com fontes",
    "Biblioteca de conhecimento",
    "Memória oficial do KORVIL",
    "Cache de link, resumo e data",
    "Planilhas e dados organizados",
    "Comparação estudo antigo x novo",
    "Conectores de dados prontos para ligar",
    "Busca dentro de tudo do KORVIL",
    "Relatórios com fonte",
    "Qualificar clientes e informações"
  ]
};
export function pedirPesquisa(assunto) { return { comando: "pesquisa-combinada", de: "kbd", nicho: "dados, pesquisa e fontes", assunto }; }
export async function executar(comando, dados = {}, config = {}) {
  if (!config.endpoint) return { ok: false, motivo: "pronto para conectar: ligue o endpoint da IA/servidor", comando, dados };
  const r = await fetch(config.endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ia: "kbd", comando, dados }) });
  return { ok: r.ok, status: r.status, resultado: r.ok ? await r.json() : null };
}
