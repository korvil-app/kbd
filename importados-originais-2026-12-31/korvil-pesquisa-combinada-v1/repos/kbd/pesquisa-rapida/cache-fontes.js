// K-B.D — cache leve: só link, resumo curto e data. Nunca o conteúdo inteiro.
const memoria = new Map();
export function guardarCache(chave, valor) {
  const item = { ...valor, guardadoEm: new Date().toISOString() };
  memoria.set(chave, item);
  try { localStorage.setItem('korvil-cache:' + chave, JSON.stringify(item)); } catch (e) {}
  return item;
}
export function lerCache(chave, maxHoras = 24) {
  let item = memoria.get(chave) || null;
  if (!item) { try { item = JSON.parse(localStorage.getItem('korvil-cache:' + chave) || 'null'); } catch (e) {} }
  if (!item) return null;
  if (Date.now() - new Date(item.guardadoEm).getTime() > maxHoras * 3600000) return null;
  return item;
}
