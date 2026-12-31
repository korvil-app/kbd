// Adaptador original KORVIL — kbd/memoria-busca (v2 frente1, offline principal)
// Base opcional online: MiniSearch (MIT) / Orama (Apache-2.0). Biblioteca nao copiada.
const CDN = 'https://cdn.jsdelivr.net/npm/minisearch@7/dist/es/index.js';
export function status(){ return {ia:'kbd',funcao:'memoria-busca',offlinePrincipal:true,
  exigeDownload:'so a biblioteca opcional via CDN na 1a vez; nenhum modelo.',semDownload:'criarIndice/buscar executam completos.'}; }
export async function carregar(){ try{ const m=await import(CDN); return {ok:true,fonte:'cdn',modulo:m}; }
  catch(e){ return {ok:false,motivo:String(e),fallback:'criarIndice/buscar'}; } }
export function tokenizar(t){ return String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
  .split(/[^a-z0-9]+/).filter(p=>p.length>1); }
export function criarIndice(documentos=[]){ const docs=documentos.map((d,i)=>typeof d==='string'
    ?{id:i,titulo:'',texto:d}:{id:d.id??i,titulo:d.titulo||'',texto:d.texto||''});
  const inv=new Map(); docs.forEach((d,di)=>{ const freq={};
    tokenizar(d.titulo+' '+d.titulo+' '+d.texto).forEach(p=>freq[p]=(freq[p]||0)+1);
    for(const [p,f] of Object.entries(freq)){ if(!inv.has(p)) inv.set(p,[]);
      inv.get(p).push({di,f}); } });
  return {docs,inv,total:docs.length}; }
export function buscar(indice,consulta,limite=10){ const pontos=new Map();
  for(const q of tokenizar(consulta)){ for(const [termo,ocorr] of indice.inv){
      if(termo!==q && !termo.startsWith(q)) continue;
      const idf=Math.log(1+indice.total/(1+ocorr.length));
      for(const {di,f} of ocorr) pontos.set(di,(pontos.get(di)||0)+(termo===q?1:0.6)*(1+Math.log(f))*idf); } }
  return [...pontos.entries()].map(([di,pontos])=>({...indice.docs[di],pontos:+pontos.toFixed(3)}))
    .sort((a,b)=>b.pontos-a.pontos).slice(0,limite); }
export function testeOffline(){ const idx=criarIndice([
    {id:'a',titulo:'Treino de pernas',texto:'agachamento leg press academia'},
    {id:'b',titulo:'Vendas',texto:'produto lucro pagamento'}]);
  const r=buscar(idx,'treino perna'); const ok=r[0]?.id==='a' && r.length>=1;
  return {ok,detalhe:{resultados:r}}; }
