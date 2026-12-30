import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="identificar-linguagem",categoria="codigo",dona="K-B.D";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kbd:codigo:identificar-linguagem",[]);h.push(registro);salvar("kbd:codigo:identificar-linguagem",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"identificar linguagem: "+(texto||"pronto"),registro}}
export function historico(){return ler("kbd:codigo:identificar-linguagem",[])}
