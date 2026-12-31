// K-B.D — lê a fonte escolhida. Se o site bloquear leitura direta, avisa sem inventar.
export async function lerFonte(fonte) {
  if (!fonte || !fonte.url) return { ok: false, motivo: 'fonte sem URL', html: '' };
  try {
    const r = await fetch(fonte.url);
    if (!r.ok) return { ok: false, motivo: 'fonte respondeu ' + r.status, html: '' };
    return { ok: true, html: await r.text(), url: fonte.url };
  } catch (e) {
    return { ok: false, motivo: 'leitura direta bloqueada; usar resumo da busca ou servidor de leitura', html: '' };
  }
}
