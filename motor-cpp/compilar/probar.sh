#!/bin/bash
# Compila nativo y corre la comparacion de 13 cartas contra el Astrolog original.
set -e
AQUI="$(cd "$(dirname "$0")" && pwd)"
bash "$AQUI/compilar_nativo.sh"
python3 -I "$AQUI/../pruebas/comparar_con_original.py" "$AQUI/../_build/nativo" "$AQUI/../efemerides"
