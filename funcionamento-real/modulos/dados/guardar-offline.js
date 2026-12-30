import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="guardar-offline",categoria="dados",dona="K-B.D";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kbd:dados:guardar-offline",[]);h.push(registro);salvar("kbd:dados:guardar-offline",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"guardar offline: "+(texto||"pronto"),registro}}
export function historico(){return ler("kbd:dados:guardar-offline",[])}
