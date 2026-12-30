import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="compactar-sem-perda",categoria="compactacao",dona="K-B.D";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kbd:compactacao:compactar-sem-perda",[]);h.push(registro);salvar("kbd:compactacao:compactar-sem-perda",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"compactar sem perda: "+(texto||"pronto"),registro}}
export function historico(){return ler("kbd:compactacao:compactar-sem-perda",[])}
