"""Compara la capa (api.cpp) con el Astrolog original (linea de comandos).
Uso: python3 -I comparar_con_original.py <carpeta_build> <carpeta_ephem>
Los argumentos del original estan escritos a mano (convenciones de Astrolog);
los de la capa usan las convenciones del mundo (zona y longitud positivas al este)."""
import json, re, subprocess, sys, os

BUILD, EPHEM = sys.argv[1], sys.argv[2]
SIGNOS = ["Ari", "Tau", "Gem", "Can", "Leo", "Vir", "Lib", "Sco", "Sag", "Cap", "Aqu", "Pis"]

# (nombre, mes, dia, anio, hora, zona_este, lon_este, lat_norte, casas, args_original)
CASOS = [
 ("Buenos Aires 1990", 11, 11, 1990, 10.5, -3, -58.36667, -34.6, 0, "11 11 1990 10:30 3W 58:22W 34:36S"),
 ("Seattle 2003", 2, 14, 2003, 13.03333, -8, -122.33333, 47.61667, 0, "2 14 2003 13:02 8W 122:20W 47:37N"),
 ("Tokio 1985 (este)", 7, 4, 1985, 23.75, 9, 139.68333, 35.68333, 0, "7 4 1985 23:45 9E 139:41E 35:41N"),
 ("Calcuta 1975 (zona 5:30)", 3, 21, 1975, 6.16667, 5.5, 88.36667, 22.56667, 0, "3 21 1975 6:10 5:30E 88:22E 22:34N"),
 ("Katmandu 2001 (zona 5:45)", 12, 31, 2001, 23.98333, 5.75, 85.31667, 27.7, 0, "12 31 2001 23:59 5:45E 85:19E 27:42N"),
 ("Sidney 2010", 1, 15, 2010, 14.5, 11, 151.21667, -33.86667, 0, "1 15 2010 14:30 11E 151:13E 33:52S"),
 ("Londres 1850", 6, 1, 1850, 12.0, 0, -0.11667, 51.5, 0, "6 1 1850 12:00 0W 0:07W 51:30N"),
 ("Roma 1582 (gregoriano)", 10, 20, 1582, 12.0, 1, 12.48333, 41.9, 0, "10 20 1582 12:00 1E 12:29E 41:54N"),
 ("Paris 1500 (juliano)", 6, 1, 1500, 12.0, 0, 2.35, 48.85, 0, "6 1 1500 12:00 0W 2:21E 48:51N"),
 ("Buenos Aires 2040", 12, 21, 2040, 0.0, -3, -58.36667, -34.6, 0, "12 21 2040 0:00 3W 58:22W 34:36S"),
 ("Seattle 2003, casas Koch", 2, 14, 2003, 13.03333, -8, -122.33333, 47.61667, 1, "2 14 2003 13:02 8W 122:20W 47:37N"),
 ("Tokio 1985, casas 4", 7, 4, 1985, 23.75, 9, 139.68333, 35.68333, 4, "7 4 1985 23:45 9E 139:41E 35:41N"),
]
# Caso final: repite el primero en el mismo proceso (prueba de llamadas seguidas)
CASOS.append(("Buenos Aires 1990 (repetida)",) + CASOS[0][1:])

def jd_ref(y, m, d, h_ut, greg):
    if m <= 2:
        y -= 1; m += 12
    a = y // 100
    b = 2 - a + a // 4 if greg else 0
    return int(365.25 * (y + 4716)) + int(30.6001 * (m + 1)) + d + b - 1524.5 + h_ut / 24.0

# 1) la capa: todos los casos en un solo proceso
entrada = "\n".join("%d %d %d %.5f %.4f %.5f %.5f %d" % c[1:9] for c in CASOS) + "\n"
r = subprocess.run([os.path.join(BUILD, "test_api")], input=entrada, capture_output=True, text=True, cwd=EPHEM)
lineas = [l for l in r.stdout.splitlines() if l.strip()]
if len(lineas) != len(CASOS):
    print("ERROR: la capa devolvio", len(lineas), "resultados para", len(CASOS), "casos")
    print(r.stderr[:500]); sys.exit(1)

def cli(args, casas):
    cmd = [os.path.join(BUILD, "astrolog"), "-YQ", "0", "-qa"] + args.split() + ["-c", str(casas), "-v"]
    out = subprocess.run(cmd, capture_output=True, text=True, cwd=EPHEM, stdin=subprocess.DEVNULL).stdout
    out = re.sub(r"\x1b\[[0-9;]*m", "", out)
    obj, cusps = [], {}
    for l in out.splitlines():
        m = re.match(r"^(.{4}):\s*(\d+)([A-Za-z]{3})(\d+)\s*([R ])", l)
        if m:
            h = re.search(r"\[\s*(\d+)\w\w house\]", l)
            obj.append(dict(n=m.group(1), min=(SIGNOS.index(m.group(3)) * 30 + int(m.group(2))) * 60 + int(m.group(4)),
                            retro=m.group(5) == "R", casa=int(h.group(1)) if h else None))
        m = re.search(r"House cusp\s+(\d+):\s*(\d+)([A-Za-z]{3})(\d+)", l)
        if m:
            cusps[int(m.group(1))] = (SIGNOS.index(m.group(3)) * 30 + int(m.group(2))) * 60 + int(m.group(4))
    return obj, cusps

def dif(a, b):
    d = abs(a - b) % 21600
    return min(d, 21600 - d)

todo_ok = True
print("%-30s %6s %8s %8s %8s %8s  %s" % ("caso", "objs", "max_min", "casas", "retro", "jd_dif", "resultado"))
jsons = []
for c, linea in zip(CASOS, lineas):
    j = json.loads(linea)
    jsons.append(j)
    if "error" in j:
        print("%-30s ERROR %s" % (c[0], j)); todo_ok = False; continue
    obj, cusps = cli(c[9], c[8])
    api = j["objetos"]
    if len(api) != len(obj):
        print("%-30s distinto numero de objetos: capa %d, original %d" % (c[0], len(api), len(obj))); todo_ok = False; continue
    maxd = max(dif(int(o["lon"] * 60), x["min"]) for o, x in zip(api, obj))
    maxd = max([maxd] + [dif(int(j["cuspides"][i] * 60), cusps[i + 1]) for i in range(12)])
    casas_mal = sum(1 for o, x in zip(api, obj) if x["casa"] is not None and o["casa"] != x["casa"])
    retro_mal = sum(1 for o, x in zip(api, obj) if o["retro"] != x["retro"])
    ut = c[4] - c[5]
    jd_dif = abs(j["jd"] - jd_ref(c[3], c[1], c[2], ut, (c[3], c[1], c[2]) >= (1582, 10, 15)))
    ok = maxd <= 1 and casas_mal == 0 and retro_mal == 0 and jd_dif < 1e-3
    todo_ok = todo_ok and ok
    print("%-30s %6d %8d %8d %8d %8.5f  %s" % (c[0], len(api), maxd, casas_mal, retro_mal, jd_dif, "OK" if ok else "REVISAR"))

repetida = jsons[0] == jsons[-1]
print("\nLlamadas seguidas: la carta repetida es identica a la primera:", "SI" if repetida else "NO")
print("RESULTADO GENERAL:", "TODO OK" if (todo_ok and repetida) else "HAY DIFERENCIAS")
