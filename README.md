# Astrolog versión celular

Adaptación no oficial de Astrolog (Walter D. Pullen) para celular.
El motor de cálculo es el C++ original; la pantalla es nueva (TypeScript).

## Cómo leer esta carpeta: la regla de la (b)

- Un archivo con **(b)** en el nombre es FALSO: solo marca el lugar y dice para qué sirve.
  Ejemplo: `Zodiaco(b).tsx`
- Cuando el archivo se hace de verdad, se guarda con el MISMO nombre SIN la (b)
  (`Zodiaco.tsx`) y se borra el de la (b).
- Los archivos falsos pesan unos 300 bytes. Los reales pesan mucho más.
- Los archivos que ya están reales en este ZIP: README.md, PLAN.md, ESTADO.md, LICENSE,
  `motor-cpp/api/api.cpp` y `motor-cpp/pruebas/test_api.cpp`.

## Mapa de carpetas

- `motor-cpp/original/` .... código fuente de Astrolog 8.00, sin tocar (lo copiás vos del ZIP)
- `motor-cpp/parches/` ..... los cambios mínimos para el celular (apagar Windows y gráficos)
- `motor-cpp/api/` ......... la capa que conecta el motor con la pantalla (un archivo por tema)
- `motor-cpp/efemerides/` .. archivos .se1 de Swiss Ephemeris (unos 2 MB)
- `motor-cpp/pruebas/` ..... pruebas contra el Astrolog original
- `motor-cpp/compilar/` .... scripts para compilar (prueba y WebAssembly)
- `src/shell/` ............. grilla vertical/horizontal, barras de menú, hoja de menú
- `src/zodiaco/` ........... la rueda (solo dibuja)
- `src/tarjetas/` .......... datos, planetas, casas, elementos, aspectos
- `src/menus/` ............. un archivo por menú
- `src/estado/` ............ carta activa y ajustes
- `src/motor/` ............. archivos chicos en TypeScript que llaman al motor
- `src/pantallas/` ......... una pantalla por cada función grande
- `src/datos/` ............. atlas, zonas horarias, textos (archivos aparte)
- `public/` ................ fuente de símbolos y motor ya compilado

## Reglas

1. Un archivo, una responsabilidad (100 a 200 líneas como máximo).
2. Cada función nueva de Astrolog se suma en tres pasos chicos: un archivo C++ en `api/`,
   uno TypeScript en `src/motor/` y una línea en el menú.
3. El código original de Astrolog no se modifica: los cambios van en `parches/` y `api/`.
4. `ESTADO.md` es la lista de control: se tilda cada archivo cuando deja de ser falso.

Licencia: GNU GPL v2 o posterior (ver LICENSE y AVISOS).
