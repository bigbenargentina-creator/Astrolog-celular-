#!/bin/bash
# Prepara una copia de trabajo del Astrolog original para compilarlo sin Windows ni graficos.
# NO modifica motor-cpp/original/. Uso: apagar_windows_y_graficos.sh <carpeta_destino>
set -e
AQUI="$(cd "$(dirname "$0")" && pwd)"
ORIG="$AQUI/../original"
DEST="${1:?Falta la carpeta de destino}"

# El original puede estar en motor-cpp/original/ o en motor-cpp/original/source/
H="$(find "$ORIG" -name astrolog.h | head -1)"
[ -n "$H" ] || { echo "ERROR: no encuentro astrolog.h dentro de motor-cpp/original/"; exit 1; }
FUENTE="$(dirname "$H")"

rm -rf "$DEST"; mkdir -p "$DEST"
cp "$FUENTE"/*.cpp "$FUENTE"/*.h "$DEST"/
rm -f "$DEST"/wdialog.cpp "$DEST"/wdriver.cpp        # solo Windows

# Comenta los #define de Windows y graficos (todo lo demas queda igual)
for d in PC WIN WSETUP GRAPH PS META SVG WIRE; do
  sed -E -i "s,^#define $d( |\$),//#define $d\1," "$DEST/astrolog.h"
done
sed -E -i "s,^#define BITMAPMODE,//#define BITMAPMODE," "$DEST/astrolog.h"
cp "$AQUI/../api/api.cpp" "$DEST/api.cpp"
cp "$AQUI/../pruebas/test_api.cpp" "$DEST/test_api.cpp"
echo "Copia de trabajo lista en $DEST"
