import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="revisar-codigo",categoria="codigo",dona="K-B.D";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kbd:codigo:revisar-codigo",[]);h.push(registro);salvar("kbd:codigo:revisar-codigo",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"revisar codigo: "+(texto||"pronto"),registro}}
export function historico(){return ler("kbd:codigo:revisar-codigo",[])}
