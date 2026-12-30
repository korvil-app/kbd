import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="testar-logica",categoria="logica",dona="K-B.D";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kbd:logica:testar-logica",[]);h.push(registro);salvar("kbd:logica:testar-logica",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"testar logica: "+(texto||"pronto"),registro}}
export function historico(){return ler("kbd:logica:testar-logica",[])}
