import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="descompactar",categoria="compactacao",dona="K-B.D";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kbd:compactacao:descompactar",[]);h.push(registro);salvar("kbd:compactacao:descompactar",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"descompactar: "+(texto||"pronto"),registro}}
export function historico(){return ler("kbd:compactacao:descompactar",[])}
