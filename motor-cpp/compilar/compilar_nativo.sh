#!/bin/bash
# Compila para la computadora (Linux/Mac, necesita g++): el Astrolog original (linea de
# comandos) y el programa de prueba de la capa. Sirve para comprobar que los calculos
# son correctos ANTES de pasar a WebAssembly.
set -e
AQUI="$(cd "$(dirname "$0")" && pwd)"
B="$AQUI/../_build/nativo"
bash "$AQUI/../parches/apagar_windows_y_graficos.sh" "$B"
cd "$B"
F="-O1 -w -Wno-write-strings -Wno-narrowing -Wno-comment"
for f in *.cpp; do
  case "$f" in astrolog.cpp|api.cpp|test_api.cpp) continue;; esac
  g++ $F -c "$f" -o "${f%.cpp}.o" &
done
g++ $F -c astrolog.cpp -o astrolog_cli.o &                 # con main  (programa original)
g++ $F -Dmain=astrolog_main -c astrolog.cpp -o astrolog_lib.o &   # sin main (para la capa)
g++ $F -c api.cpp -o api.o &
g++ $F -c test_api.cpp -o test_api.o &
wait
LIBS=$(ls *.o | grep -v -e '^astrolog_cli.o$' -e '^astrolog_lib.o$' -e '^test_api.o$')
g++ -o astrolog astrolog_cli.o $(ls *.o | grep -v -e '^astrolog_cli.o$' -e '^astrolog_lib.o$' -e '^test_api.o$' -e '^api.o$') -lm -ldl
g++ -o test_api test_api.o astrolog_lib.o $LIBS -lm -ldl
echo "Listo: $B/astrolog y $B/test_api"
