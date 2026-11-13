/*
** api.cpp - Capa de conexion entre Astrolog (C++) y la pantalla (TypeScript).
** Calcula una carta natal y devuelve posiciones y casas como JSON.
** Astrolog (c) Walter D. Pullen, GPL v2 o posterior. Adaptacion no oficial.
*/

#include "astrolog.h"
#include <stdio.h>
#include <stdarg.h>
#include <string.h>
#include <math.h>

static int fIniciado = 0;

// Agrega texto al buffer de salida sin pasarse del limite.
static int Agregar(char *out, int outMax, int pos, const char *fmt, ...)
{
  va_list ap;
  int n;

  if (pos < 0 || pos >= outMax - 1)
    return -1;
  va_start(ap, fmt);
  n = vsnprintf(out + pos, outMax - pos, fmt, ap);
  va_end(ap);
  if (n < 0 || n >= outMax - pos)
    return -1;
  return pos + n;
}

// Calcula una carta. Convenciones de ENTRADA (las del mundo, no las de Astrolog):
//   zona_este: horas respecto de UT, positivo al este (Buenos Aires = -3)
//   lon_este : grados decimales, positivo al este (Buenos Aires = -58.37)
//   lat_norte: grados decimales, positivo al norte (Buenos Aires = -34.6)
//   casas    : numero de sistema de casas de Astrolog (0 = Placidus)
// Devuelve la cantidad de caracteres escritos en out, o un numero negativo si falla.
extern "C" int astrolog_carta_json(int mes, int dia, int anio, double hora,
  double zona_este, double lon_este, double lat_norte, int casas,
  char *out, int outMax)
{
  char sMes[16], sDia[16], sAnio[16], sHora[16], sZona[32], sLon[32], sLat[32];
  char sCasas[16], sVel[32], sRetro[8];
  char *argv[20];
  int argc = 0, hh, mi, zh, zm, i, pos, primero;
  double z;

  hh = (int)floor(hora);
  mi = (int)floor((hora - hh) * 60.0 + 0.5);
  if (mi >= 60) { mi -= 60; hh++; }

  sprintf(sMes, "%d", mes); sprintf(sDia, "%d", dia); sprintf(sAnio, "%d", anio);
  sprintf(sHora, "%d:%02d", hh, mi);
  z = -zona_este;                                   // Astrolog: positivo al oeste
  zh = (int)floor(fabs(z));                         // zona en formato H:MM
  zm = (int)floor((fabs(z) - zh) * 60.0 + 0.5);
  if (zm >= 60) { zm -= 60; zh++; }
  sprintf(sZona, "%d:%02d%c", zh, zm, z >= 0.0 ? 'W' : 'E');
  sprintf(sLon, "%.5f%c", fabs(lon_este), lon_este >= 0.0 ? 'E' : 'W');
  sprintf(sLat, "%.5f%c", fabs(lat_norte), lat_norte >= 0.0 ? 'N' : 'S');
  sprintf(sCasas, "%d", casas);

  argv[argc++] = (char *)"astrolog";
  argv[argc++] = (char *)"-qa";
  argv[argc++] = sMes; argv[argc++] = sDia; argv[argc++] = sAnio;
  argv[argc++] = sHora; argv[argc++] = sZona; argv[argc++] = sLon; argv[argc++] = sLat;
  argv[argc++] = (char *)"-c"; argv[argc++] = sCasas;

  if (!fIniciado) {
    InitProgram();
    fIniciado = 1;
  } else
    InitVariables();
  is.szProgName = argv[0];
  if (!FProcessSwitches(argc, argv))
    return -2;
  ciTran = ciHexa = ciFive = ciFour = ciThre = ciTwin = ciMain = ciCore;

  CastChart(1);

  pos = 0;
  pos = Agregar(out, outMax, pos,
    "{\"motor\":\"Astrolog %s\",\"jd\":%.5f,\"casas\":%d,\"objetos\":[",
    szVersionCore, JulianDayFromTime(is.T), casas);   // el mismo dia juliano que imprime Astrolog
  primero = 1;
  for (i = 1; i <= cObj && pos >= 0; i++) {
    if (ignore[i])
      continue;
    // Fortuna, Vertex y Punto Este no son cuerpos: su "velocidad" no significa nada.
    if (i >= oFor) {
      strcpy(sVel, "null"); strcpy(sRetro, "false");
    } else {
      sprintf(sVel, "%.6f", ret[i]); strcpy(sRetro, ret[i] < 0.0 ? "true" : "false");
    }
    pos = Agregar(out, outMax, pos,
      "%s{\"id\":%d,\"nombre\":\"%s\",\"lon\":%.6f,\"lat\":%.6f,\"vel\":%s,\"retro\":%s,\"casa\":%d}",
      primero ? "" : ",", i, szObjName[i], planet[i], planetalt[i], sVel, sRetro, inhouse[i]);
    primero = 0;
  }
  pos = Agregar(out, outMax, pos, "],\"cuspides\":[");
  for (i = 1; i <= cSign && pos >= 0; i++)
    pos = Agregar(out, outMax, pos, "%s%.6f", i > 1 ? "," : "", chouse[i]);
  pos = Agregar(out, outMax, pos, "]}");
  return pos;
}
