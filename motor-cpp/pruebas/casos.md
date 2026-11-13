# Casos de prueba del motor

Los 13 casos viven en `motor-cpp/pruebas/comparar_con_original.py`. Se corren con
`bash motor-cpp/compilar/probar.sh`. Resultado esperado: `RESULTADO GENERAL: TODO OK`.

Cubren: hemisferios N/S y E/O, zonas 5:30 y 5:45, eras juliana y gregoriana (1500, 1582),
fechas futuras (2040), sistemas de casas 0 (Placidus), 1 (Koch) y 4, y llamadas repetidas.
