'use strict';
// K-B.D: dado, banco e pesquisa. Ancora de referencia: Supabase (ver fontes.json), recriado local.
function criarBanco(){return{tabelas:{},usuarios:{},arquivos:[],vetores:[]};}
function criarTabela(b,nome){nome=String(nome||'').trim().toLowerCase();if(!/^[a-z_][a-z0-9_]*$/.test(nome))throw new Error('nome de tabela invalido');if(!b.tabelas[nome])b.tabelas[nome]=[];return b.tabelas[nome];}
function inserir(b,tabela,registro){var t=criarTabela(b,tabela);var r=Object.assign({},registro);if(r.id==null)r.id=t.length+1;t.push(r);return r;}
function listar(b,tabela){return (b.tabelas[String(tabela).toLowerCase()]||[]).slice();}
function parseSQL(sql){var m=/^\s*select\s+(.+?)\s+from\s+([a-z_][a-z0-9_]*)(?:\s+where\s+(.+?))?\s*;?\s*$/i.exec(String(sql||''));if(!m)throw new Error('SQL nao suportado: use SELECT colunas FROM tabela WHERE coluna = valor');var colunas=m[1].trim()==='*'?['*']:m[1].split(',').map(function(s){return s.trim().toLowerCase();});var condicoes=[];if(m[3]){m[3].split(/\s+and\s+/i).forEach(function(p){var c=/^([a-z_][a-z0-9_]*)\s*=\s*(?:'([^']*)'|(-?\d+(?:\.\d+)?))$/i.exec(p.trim());if(!c)throw new Error('condicao nao suportada: '+p);condicoes.push({coluna:c[1].toLowerCase(),valor:c[2]!=null?c[2]:Number(c[3])});});}return{colunas:colunas,tabela:m[2].toLowerCase(),condicoes:condicoes};}
function executarSQL(b,sql){var q=parseSQL(sql);return listar(b,q.tabela).filter(function(r){return q.condicoes.every(function(c){return String(r[c.coluna])===String(c.valor);});}).map(function(r){if(q.colunas[0]==='*')return Object.assign({},r);var o={};q.colunas.forEach(function(c){o[c]=r[c];});return o;});}
function tokenizar(t){return String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/[a-z0-9]+/g)||[];}
function embedding(texto,vocabulario){var toks=tokenizar(texto);return vocabulario.map(function(p){return toks.filter(function(t){return t===p;}).length;});}
function cosseno(a,b){if(!a||!b||a.length!==b.length||!a.length)return 0;var dot=0,na=0,nb=0;for(var i=0;i<a.length;i++){dot+=a[i]*b[i];na+=a[i]*a[i];nb+=b[i]*b[i];}if(!na||!nb)return 0;return dot/(Math.sqrt(na)*Math.sqrt(nb));}
function buscaVetor(documentos,consulta){var vocab=[];documentos.forEach(function(d){tokenizar(d.texto).forEach(function(t){if(vocab.indexOf(t)<0)vocab.push(t);});});tokenizar(consulta).forEach(function(t){if(vocab.indexOf(t)<0)vocab.push(t);});var q=embedding(consulta,vocab);return documentos.map(function(d){return{id:d.id,texto:d.texto,similaridade:cosseno(q,embedding(d.texto,vocab))};}).sort(function(x,y){return y.similaridade-x.similaridade;});}
var api={criarBanco:criarBanco,criarTabela:criarTabela,inserir:inserir,listar:listar,parseSQL:parseSQL,executarSQL:executarSQL,tokenizar:tokenizar,embedding:embedding,cosseno:cosseno,buscaVetor:buscaVetor};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
if(typeof window!=='undefined')window.KBD=api;
