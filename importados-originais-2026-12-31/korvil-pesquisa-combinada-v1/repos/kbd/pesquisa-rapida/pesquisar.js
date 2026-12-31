// K-B.D — dono da pesquisa/dados. Não copiar este motor para outras IAs.
export async function pesquisar(assunto, config = {}) {
  const termo = String(assunto || '').trim();
  if (!termo) return { ok: false, motivo: 'assunto vazio', fontes: [] };
  if (config.buscaEndpoint) {
    const r = await fetch(config.buscaEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ assunto: termo }) });
    if (!r.ok) return { ok: false, motivo: 'busca respondeu ' + r.status, fontes: [] };
    const dados = await r.json();
    return { ok: true, fontes: dados.fontes || dados.results || [] };
  }
  // Padrão sem chave: Wikipedia em português.
  const url = 'https://pt.wikipedia.org/w/api.php?action=opensearch&limit=5&namespace=0&format=json&origin=*&search=' + encodeURIComponent(termo);
  const r = await fetch(url);
  if (!r.ok) return { ok: false, motivo: 'Wikipedia respondeu ' + r.status, fontes: [] };
  const dados = await r.json();
  const fontes = (dados[1] || []).map((titulo, i) => ({ titulo, resumo: dados[2][i] || '', url: dados[3][i] || '', origem: 'Wikipedia' }));
  return { ok: fontes.length > 0, motivo: fontes.length ? '' : 'nenhuma fonte encontrada', fontes };
}
