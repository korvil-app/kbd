import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="buscar-dados",categoria="dados",dona="K-B.D";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kbd:dados:buscar-dados",[]);h.push(registro);salvar("kbd:dados:buscar-dados",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"buscar dados: "+(texto||"pronto"),registro}}
export function historico(){return ler("kbd:dados:buscar-dados",[])}
