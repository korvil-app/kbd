// K-B.D — lógica/correção do texto transcrito (parte do Chat Ao Vivo, sem API)
window.KORVIL_CHAT_PARTS=window.KORVIL_CHAT_PARTS||{};
window.KORVIL_CHAT_PARTS['K-B.D']={nome:'K-B.D',funcao:'lógica/correção do texto transcrito',
corrigir(trechos,interino){let partes=[];
 const junta=(a,b)=>{a=a.trim();b=b.trim();if(!a)return b;const aw=a.split(/\s+/),bw=b.split(/\s+/);for(let n=Math.min(aw.length,bw.length);n>0;n--){if(aw.slice(-n).join(' ').toLowerCase()===bw.slice(0,n).join(' ').toLowerCase())return a+' '+bw.slice(n).join(' ')}return a+' '+b};
 (trechos||[]).forEach(alts=>{const esc=(alts||[]).slice().sort((x,y)=>this.pontos(y)-this.pontos(x))[0]||'';partes.push(esc)});
 let t=partes.reduce(junta,'');if(interino)t=junta(t,interino);
 const nomes=[[/\bcorvil\b/gi,'KORVIL'],[/\bclone\b/gi,'K-LONE'],[/\bcore\b/gi,'Kor'],[/\bconversa\b/gi,'K-ONVERSA'],[/\bcalma\b/gi,'K-ALMA'],[/\bomega\b/gi,'Ômega'],[/\bponto final\b/gi,'.'],[/\bvírgula\b/gi,','],[/\bnova linha\b/gi,'\n']];
 nomes.forEach(([r,v])=>t=t.replace(r,v));t=t.replace(/\s+([.,!?])/g,'$1').trim();if(t)t=t[0].toUpperCase()+t.slice(1);if(t&&!/[.!?]$/.test(t))t+='.';return t},
pontos(s){return (s.match(/korvil|k-lone|kor|kai|alfa|ômega/gi)||[]).length*3+s.length/100}
};
