import {REPOS} from "./nucleo.js";
export const dona="K-B.D";
export function conectarTudo(){return REPOS.map(r=>({repo:"korvil-app/"+r,url:"https://korvil-app.github.io/"+r+"/funcionamento-real/"}))}
