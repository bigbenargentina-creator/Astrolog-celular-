#!/bin/bash
# Compila la capa + Astrolog a WebAssembly con Emscripten (emcc debe estar activo).
# Resultado en public/motor/: astrolog.js, astrolog.wasm, astrolog.data (efemerides).
set -e
AQUI="$(cd "$(dirname "$0")" && pwd)"
RAIZ="$AQUI/../.."
B="$AQUI/../_build/wasm"
SALIDA="$RAIZ/public/motor"
command -v emcc >/dev/null || { echo "ERROR: emcc no esta disponible (instalar/activar Emscripten)"; exit 1; }

bash "$AQUI/../parches/apagar_windows_y_graficos.sh" "$B"
rm -f "$B/test_api.cpp"
mkdir -p "$SALIDA"

# Solo los archivos .se1 de efemerides van dentro del .data (los .txt de estrellas tambien)
EF="$B/efemerides"; mkdir -p "$EF"
cp "$AQUI/../efemerides"/*.se1 "$AQUI/../efemerides"/*.txt "$EF"/ 2>/dev/null || true

cd "$B"
SRC=$(ls *.cpp)
emcc -O2 -w -Dmain=astrolog_main -fpermissive -Wno-write-strings $SRC \
  -o "$SALIDA/astrolog.js" \
  -sMODULARIZE=1 -sEXPORT_ES6=1 -sEXPORT_NAME=crearMotorAstrolog \
  -sEXPORTED_FUNCTIONS=_astrolog_carta_json,_malloc,_free \
  -sEXPORTED_RUNTIME_METHODS=ccall,cwrap,UTF8ToString,stringToUTF8,FS \
  -sALLOW_MEMORY_GROWTH=1 -sINITIAL_MEMORY=33554432 -sSTACK_SIZE=2097152 \
  -sENVIRONMENT=web,worker,node \
  --preload-file "$EF@/"
ls -l "$SALIDA"
