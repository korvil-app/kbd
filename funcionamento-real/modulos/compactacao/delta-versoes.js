import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="delta-versoes",categoria="compactacao",dona="K-B.D";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kbd:compactacao:delta-versoes",[]);h.push(registro);salvar("kbd:compactacao:delta-versoes",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"delta versoes: "+(texto||"pronto"),registro}}
export function historico(){return ler("kbd:compactacao:delta-versoes",[])}
