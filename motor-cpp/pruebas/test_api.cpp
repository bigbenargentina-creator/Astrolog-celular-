// Prueba nativa de la capa: lee casos por la entrada estandar (uno por linea)
// y escribe un JSON por linea. Todos los casos corren en el mismo proceso,
// asi se prueba tambien que se pueden calcular varias cartas seguidas.
// Cada linea: mes dia anio hora zona_este lon_este lat_norte casas
#include <stdio.h>
#include <stdlib.h>

extern "C" int astrolog_carta_json(int, int, int, double, double, double, double,
  int, char *, int);

int main(void)
{
  static char buf[65536];
  int mes, dia, anio, casas, n;
  double hora, zona, lon, lat;

  while (scanf("%d %d %d %lf %lf %lf %lf %d", &mes, &dia, &anio, &hora, &zona,
    &lon, &lat, &casas) == 8) {
    n = astrolog_carta_json(mes, dia, anio, hora, zona, lon, lat, casas,
      buf, sizeof(buf));
    if (n < 0)
      printf("{\"error\":%d}\n", n);
    else
      printf("%s\n", buf);
  }
  return 0;
}
