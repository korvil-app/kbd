// K-ONECTOR:motor:k-bd — carrega o motor aberto da dona sob demanda (pesos no aparelho)
export const MOTOR={"ia": "K-B.D", "key": "k-bd", "motor": "scikit-learn", "licenca": "BSD-3-Clause", "fonte": "scikit-learn/scikit-learn", "uso": "logica/dados/algoritmos", "repo_dona": "kbd", "regra": "arquivo do motor SO na dona; outras IAs so comando/link K-ONECTOR, sem duplicar arquivo inteiro", "pesos": "pesos grandes baixam uma vez no aparelho dele, nao pesam no repo"};
export async function carregarMotor(){return MOTOR}
