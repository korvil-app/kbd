# memoria-busca — kbd (v2 frente1, offline principal)

Base de codigo aberto: MiniSearch (MIT) e Orama (Apache-2.0). Credito/licenca em `CREDITOS-E-LICENCAS.md`; biblioteca nao copiada.

## Executa offline agora (sem internet, sem API)
indice invertido local TF-IDF com busca por prefixo — busca real sem biblioteca e sem API.

## O que exige download/internet/modelo
So a biblioteca opcional: download do CDN na 1a vez (internet), sem modelo/pesos. O offline abaixo nao precisa dela. Orama idem (CDN/pacote, sem modelo).

## Testar de verdade
- Terminal nesta pasta: `node teste-offline.mjs` (sai 0 = passou).
- Navegador: servir a pasta (`python3 -m http.server`) e abrir `index.html`; botao offline nao usa internet. Modulo JS nao abre direito por `file://` em todo navegador.

API externa, se um dia entrar, so agrega por cima — o principal e este offline. Nenhuma chave/segredo neste pacote.
