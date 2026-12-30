import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="exportar",categoria="dados",dona="K-B.D";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kbd:dados:exportar",[]);h.push(registro);salvar("kbd:dados:exportar",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"exportar: "+(texto||"pronto"),registro}}
export function historico(){return ler("kbd:dados:exportar",[])}
