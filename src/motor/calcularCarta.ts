// Convierte lo que devuelve el motor en datos listos para las tarjetas y la rueda.
import type { CartaCruda } from './tipos.ts';

export const SIGNOS = ['Ari','Tau','Gem','Can','Leo','Vir','Lib','Esc','Sag','Cap','Acu','Pis'] as const;
// Nombres en espanol de los 12 signos y los 11 primeros astros
export const SIGNOS_ES = ['Ari','Tau','Gem','Can','Leo','Vir','Lib','Esc','Sag','Cap','Acu','Pis'];

export interface Posicion { signo: number; grado: number; minuto: number; }

// 0..360 -> signo (0..11), grado y minuto dentro del signo (como los imprime Astrolog: se trunca)
export function aPosicion(lon: number): Posicion {
  const total = Math.floor((((lon % 360) + 360) % 360) * 60 + 1e-6);   // arcominutos
  return { signo: Math.floor(total / 1800), grado: Math.floor((total % 1800) / 60), minuto: total % 60 };
}

export function textoPosicion(lon: number): string {
  const p = aPosicion(lon);
  return `${p.grado}°${String(p.minuto).padStart(2, '0')}′ ${SIGNOS_ES[p.signo]}`;
}

export interface AstroListo {
  id: number; nombre: string; lon: number; pos: Posicion; texto: string; retro: boolean; casa: number;
}

export interface CartaLista {
  jd: number; astros: AstroListo[]; cuspides: number[];
  asc: number; mc: number;     // longitudes del ascendente y del medio cielo
}

export function prepararCarta(c: CartaCruda): CartaLista {
  const astros = c.objetos.map(o => ({
    id: o.id, nombre: o.nombre, lon: o.lon, pos: aPosicion(o.lon),
    texto: textoPosicion(o.lon), retro: o.retro, casa: o.casa,
  }));
  return { jd: c.jd, astros, cuspides: c.cuspides, asc: c.cuspides[0], mc: c.cuspides[9] };
}
