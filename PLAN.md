# Plan de trabajo

| Fase | Qué se hace | Dónde |
|---|---|---|
| 0 | Motor recortado y capa de conexión para una carta natal (EN CURSO: ya calcula la carta de ejemplo) | motor-cpp/ |
| 1 | Corregir detalles, probar unas diez cartas contra el original y armar la compilación a WebAssembly | motor-cpp/compilar/ |
| 2 | Conectar zodíaco y tarjetas con datos reales en lugar de la carta de ejemplo | src/ |
| 3 | Formulario de datos, guardar y abrir cartas, atlas y zonas horarias, ajustes | src/ + motor-cpp/api/ |
| 4 | Análisis: influencias, partes árabes, decanatos, interpretaciones | api/ + menús |
| 5 | Predicción: tránsitos, progresiones, retornos, efemérides | api/ + menús |
| 6 | Relaciones: sinastría y compuesta | api/ + menús |
| 7 | Mapas: astrocartografía, mapa mundial, globo | api/ + menús |
| 8 | Extras: eclipses, lunas, estrellas, exoplanetas, órbitas propias | api/ + menús |

Cada fase se verifica comparando con el Astrolog 8.00 original compilado.

Pendientes conocidos de la Fase 0 (api.cpp):
1. El campo jd trae el día juliano entero, sin la hora.
2. La velocidad de puntos derivados (Fortuna, Vértex) no tiene sentido y hay que ocultarla.
3. Falta probar varias cartas seguidas, zonas del este y fechas antiguas.
