import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="deduplicar-blocos",categoria="compactacao",dona="K-B.D";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kbd:compactacao:deduplicar-blocos",[]);h.push(registro);salvar("kbd:compactacao:deduplicar-blocos",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"deduplicar blocos: "+(texto||"pronto"),registro}}
export function historico(){return ler("kbd:compactacao:deduplicar-blocos",[])}
