// Calcula TODO lo que se dibuja en la rueda (puntos, marcas, giros). No toca la pantalla.
import type { CartaLista } from '../motor/calcularCarta.ts';
import { ASTROS_EN_RUEDA, COLOR, ELEMENTO, LARGO, R, SEPARACION_MIN } from './tema.ts';
import { ASTRO_GLIFO, SIGNOS_GLIFO } from './glifos.ts';

const f2 = (n: number) => Math.round(n * 100) / 100;
const rad = (g: number) => (g * Math.PI) / 180;

export interface Linea { x1: number; y1: number; x2: number; y2: number; color: string; w: number; }
export interface Texto { x: number; y: number; t: string; color: string; giro?: number; id?: number; }

export interface DatosRueda {
  marcas: Linea[]; divisores: Linea[]; signos: Texto[];
  cuspides: Linea[]; numerosCasa: Texto[];
  marcasPlanetas: Linea[]; planetas: Texto[];
  asc: Texto; mc: Texto;
}

export function construirRueda(carta: CartaLista): DatosRueda {
  const rot = 180 - carta.asc;                       // grados donde cae Aries 0 (antihorario desde la derecha)
  const pt = (lon: number, r: number) => {
    const a = rad(rot + lon);
    return { x: f2(r * Math.cos(a)), y: f2(-r * Math.sin(a)) };
  };
  const linea = (lon: number, r1: number, r2: number, color: string, w: number): Linea => {
    const a = pt(lon, r1), b = pt(lon, r2);
    return { x1: a.x, y1: a.y, x2: b.x, y2: b.y, color, w };
  };

  const marcas: Linea[] = [];
  for (let g = 0; g < 360; g++) {
    const en = g % 30;
    if (en % 10 === 0) marcas.push(linea(g, R.signosInt, R.signosInt - LARGO.g10, COLOR.linea, 1.7));
    else if (en % 5 === 0) marcas.push(linea(g, R.signosInt, R.signosInt - LARGO.g5, COLOR.linea, 1.7));
    else marcas.push(linea(g, R.signosInt, R.signosInt - LARGO.g1, COLOR.tenue, 0.9));
  }

  const divisores: Linea[] = [], signos: Texto[] = [];
  for (let k = 0; k < 12; k++) {
    divisores.push(linea(k * 30, R.signosInt, R.exterior, COLOR.linea, 1.2));
    const lon = k * 30 + 15, q = pt(lon, R.signoTxt), ang = rot + lon;
    let giro = 90 - ang;                             // la parte de arriba del simbolo mira hacia afuera
    if (Math.sin(rad(ang)) < 0) giro += 180;         // mitad inferior: se lee derecho
    signos.push({ x: q.x, y: q.y, t: SIGNOS_GLIFO[k], color: ELEMENTO[k % 4], giro: f2(giro) });
  }

  const cuspides: Linea[] = [], numerosCasa: Texto[] = [];
  carta.cuspides.forEach((cu, i) => {
    const angular = i === 0 || i === 3 || i === 6 || i === 9;
    cuspides.push(linea(cu, R.casasInt, R.bandaInt, angular ? COLOR.angular : COLOR.cuspide, angular ? 2.6 : 1.2));
    let sig = carta.cuspides[(i + 1) % 12]; if (sig < cu) sig += 360;
    const m = pt((cu + sig) / 2, R.casaNum);
    numerosCasa.push({ x: m.x, y: m.y, t: String(i + 1), color: COLOR.casaNum });
  });

  // Astros dibujados, ordenados por longitud; se separan visualmente los que quedan muy juntos
  const astros = carta.astros.filter(a => ASTROS_EN_RUEDA.includes(a.id)).sort((a, b) => a.lon - b.lon);
  const vis = astros.map(a => a.lon);
  for (let it = 0; it < 120; it++) {
    for (let k = 0; k < astros.length; k++) {
      const j = (k + 1) % astros.length;
      let hueco = vis[j] - vis[k];
      if (k === astros.length - 1) hueco += 360;
      if (hueco < SEPARACION_MIN) { const e = (SEPARACION_MIN - hueco) / 2; vis[k] -= e; vis[j] += e; }
    }
  }
  const marcasPlanetas = astros.map(a => linea(a.lon, R.bandaInt, R.planetaMarca, COLOR.planeta, 2.2));
  const planetas = astros.map((a, i) => {
    const q = pt(vis[i], R.planeta);
    return { x: q.x, y: q.y, t: ASTRO_GLIFO[a.id] ?? '?', color: ELEMENTO[a.pos.signo % 4], id: a.id };
  });

  const a = pt(carta.asc, 148), m = pt(carta.mc, 148);
  return {
    marcas, divisores, signos, cuspides, numerosCasa, marcasPlanetas, planetas,
    asc: { x: a.x, y: a.y, t: 'Asc', color: COLOR.angular },
    mc: { x: m.x, y: m.y, t: 'MC', color: COLOR.angular },
  };
}
