import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="validar-schema",categoria="logica",dona="K-B.D";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kbd:logica:validar-schema",[]);h.push(registro);salvar("kbd:logica:validar-schema",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"validar schema: "+(texto||"pronto"),registro}}
export function historico(){return ler("kbd:logica:validar-schema",[])}
