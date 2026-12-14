#!/usr/bin/env bash
# K-B.D em Bash — valido = campos completos e sem duplicado
validarregistro() { echo $(( $1 + $2 )); }
echo "K-B.D: $(validarregistro 2 3)"
