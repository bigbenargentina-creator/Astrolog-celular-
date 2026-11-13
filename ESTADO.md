# Estado de los archivos

[x] = real   [ ] = falso (b), todavía por hacer

## Reales

- [x] `README.md` — documentación
- [x] `PLAN.md` — plan de trabajo
- [x] `ESTADO.md` — esta lista
- [x] `LICENSE` — GNU GPL v2
- [x] `motor-cpp/api/api.cpp` — capa: carta natal en JSON (v0, con 3 pendientes; ver PLAN.md)
- [x] `motor-cpp/pruebas/test_api.cpp` — prueba nativa de la capa

## Por hacer (archivos falsos)

### Fase 0
- [ ] `motor-cpp/original/LEEME.md` — copiar aquí la carpeta source del ZIP de Astrolog 8.00, SIN modificar

### Fase 1
- [ ] `comandos.csv` — lista de control: cada comando de Astrolog, su módulo y su estado
- [ ] `.github/workflows/compilar.yml` — compilación automática a WebAssembly en GitHub Actions
- [ ] `motor-cpp/parches/apagar_windows_y_graficos.sh` — crea la copia de trabajo apagando Windows y gráficos de escritorio
- [ ] `motor-cpp/efemerides/LEEME.md` — copiar aquí sepl_18.se1, semo_18.se1, seas_18.se1 y los de asteroides (unos 2 MB)
- [ ] `motor-cpp/pruebas/casos.md` — lista de cartas de prueba (fecha, hora, lugar) y resultados esperados
- [ ] `motor-cpp/pruebas/comparar_con_original.py` — compara la salida de la capa con el Astrolog original
- [ ] `motor-cpp/compilar/compilar_nativo.sh` — compila el motor en la computadora para probarlo
- [ ] `motor-cpp/compilar/compilar_wasm.sh` — compila el motor a WebAssembly para el celular
- [ ] `public/motor/LEEME.md` — aquí queda el motor ya compilado (astrolog.wasm)

### Fase 2
- [ ] `package.json` — dependencias del proyecto de pantalla (React, TypeScript, Vite)
- [ ] `index.html` — página de arranque de la app
- [ ] `tsconfig.json` — configuración de TypeScript
- [ ] `vite.config.ts` — configuración de Vite (empaquetado)
- [ ] `AVISOS.md` — créditos y licencias de terceros (texto original de Astrolog -Hc)
- [ ] `motor-cpp/api/api_aspectos.cpp` — aspectos y orbes de una carta, como los calcula Astrolog
- [ ] `src/main.tsx` — punto de entrada: monta App
- [ ] `src/App.tsx` — arma la pantalla; solo compone (unas 20 líneas)
- [ ] `src/shell/Shell.tsx` — grilla vertical y horizontal (áreas top, wheel, cards, bottom)
- [ ] `src/shell/BarraMenu.tsx` — barra superior (5 menús) y barra inferior (4 menús)
- [ ] `src/shell/HojaMenu.tsx` — hoja desplegable con las opciones de cada menú
- [ ] `src/shell/useOrientacion.ts` — detecta si el celular está vertical u horizontal
- [ ] `src/zodiaco/Zodiaco.tsx` — dibuja la rueda; recibe posiciones ya calculadas
- [ ] `src/zodiaco/geometria.ts` — puntos, marcas de grado, giro de signos, separación de planetas
- [ ] `src/zodiaco/glifos.ts` — símbolos de signos y planetas (fuente Astronomicon)
- [ ] `src/zodiaco/tema.ts` — tamaños, grosores y colores de la rueda en un solo lugar
- [ ] `src/tarjetas/DatosCard.tsx` — fecha, hora, zona, lugar, casas, zodiaco, día juliano
- [ ] `src/tarjetas/PlanetasCard.tsx` — dos columnas de planetas; los astros van primero
- [ ] `src/tarjetas/CasasCard.tsx` — grilla de casas de 4 por 3
- [ ] `src/tarjetas/ElementosCard.tsx` — conteo de fuego, tierra, aire y agua con barra
- [ ] `src/tarjetas/AspectosCard.tsx` — lista de aspectos con orbe
- [ ] `src/menus/index.ts` — reúne los 9 menús y los reparte entre barra superior e inferior
- [ ] `src/menus/archivo.ts` — opciones del menú Archivo
- [ ] `src/menus/editar.ts` — opciones del menú Editar
- [ ] `src/menus/ver.ts` — opciones del menú Ver
- [ ] `src/menus/datos.ts` — opciones del menú Datos
- [ ] `src/menus/ajustes.ts` — opciones del menú Ajustes
- [ ] `src/menus/carta.ts` — opciones del menú Carta
- [ ] `src/menus/graficos.ts` — opciones del menú Gráficos
- [ ] `src/menus/animar.ts` — opciones del menú Animar
- [ ] `src/menus/ayuda.ts` — opciones del menú Ayuda
- [ ] `src/estado/carta.ts` — la carta activa (y la carta 2 para relaciones)
- [ ] `src/motor/cargarMotor.ts` — carga el motor compilado (WebAssembly) y sus archivos
- [ ] `src/motor/tipos.ts` — formas de los datos que devuelve el motor
- [ ] `src/motor/carta.ts` — llama al motor para calcular una carta natal
- [ ] `src/pantallas/Ayuda.tsx` — cómo funciona, referencias y créditos
- [ ] `public/fonts/LEEME.md` — copiar aquí Astronomicon y su licencia OFL (carpeta font del ZIP de Astrolog)

### Fase 3
- [ ] `motor-cpp/api/api_archivo.cpp` — abrir y guardar cartas, lista de cartas
- [ ] `motor-cpp/api/api_ajustes.cpp` — pasar al motor los ajustes: casas, zodiaco, objetos, órbitas
- [ ] `src/estado/ajustes.ts` — ajustes: casas, zodiaco, objetos, aspectos, órbitas y manejo del tiempo
- [ ] `src/pantallas/Archivo.tsx` — abrir, guardar y lista de cartas
- [ ] `src/pantallas/DatosCarta.tsx` — formulario de fecha, hora, lugar y zona
- [ ] `src/pantallas/Ajustes.tsx` — formularios de ajustes: casas, zodiaco, objetos, aspectos, cálculo
- [ ] `src/datos/atlas/LEEME.md` — atlas de ciudades (archivo aparte, carga bajo demanda)
- [ ] `src/datos/zonas/LEEME.md` — zonas horarias históricas

### Fase 4
- [ ] `motor-cpp/api/api_analisis.cpp` — influencias, partes árabes, decanatos, esotérica, interpretaciones
- [ ] `src/motor/analisis.ts` — llama al motor: análisis
- [ ] `src/pantallas/Analisis.tsx` — pantalla de análisis e interpretaciones
- [ ] `src/datos/textos/LEEME.md` — textos de interpretación y de ayuda

### Fase 5
- [ ] `motor-cpp/api/api_transitos.cpp` — tránsitos y gráficos de tránsitos
- [ ] `motor-cpp/api/api_progresiones.cpp` — progresiones, arco solar, retornos, armónicos
- [ ] `motor-cpp/api/api_efemerides.cpp` — efemérides, calendario, salida y puesta
- [ ] `src/motor/transitos.ts` — llama al motor: tránsitos
- [ ] `src/motor/progresiones.ts` — llama al motor: progresiones y retornos
- [ ] `src/pantallas/Transitos.tsx` — pantalla de tránsitos
- [ ] `src/pantallas/Progresiones.tsx` — pantalla de progresiones y retornos
- [ ] `src/pantallas/Efemerides.tsx` — pantalla de efemérides y calendario

### Fase 6
- [ ] `motor-cpp/api/api_relaciones.cpp` — sinastría, compuesta, puntos medios espacio-tiempo, biorritmo
- [ ] `src/motor/relaciones.ts` — llama al motor: sinastría y compuesta
- [ ] `src/pantallas/Sinastria.tsx` — pantalla de sinastría y compuesta

### Fase 7
- [ ] `motor-cpp/api/api_mapas.cpp` — astrocartografía, mapa mundial, globo, horizonte local
- [ ] `src/motor/mapas.ts` — llama al motor: astrocartografía y mapas
- [ ] `src/pantallas/Mapas.tsx` — pantalla de astrocartografía y mapas

### Fase 8
- [ ] `motor-cpp/api/api_extras.cpp` — asteroides extra, estrellas, eclipses, lunas, exoplanetas, órbitas propias
- [ ] `src/motor/extras.ts` — llama al motor: eclipses, lunas, estrellas, exoplanetas
- [ ] `src/pantallas/Extras.tsx` — pantalla de eclipses, lunas, estrellas, exoplanetas

