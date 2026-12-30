import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="sincronizar",categoria="dados",dona="K-B.D";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kbd:dados:sincronizar",[]);h.push(registro);salvar("kbd:dados:sincronizar",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"sincronizar: "+(texto||"pronto"),registro}}
export function historico(){return ler("kbd:dados:sincronizar",[])}
