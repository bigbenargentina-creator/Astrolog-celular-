// Carga el motor (WebAssembly) una sola vez y lo reutiliza.
import type { CartaCruda, EntradaCarta } from './tipos.ts';

export interface Motor { calcular(e: EntradaCarta): CartaCruda; }

const MAX = 65536;
let promesa: Promise<Motor> | null = null;

// base: carpeta donde estan astrolog.js/.wasm/.data (en la app: BASE_URL + 'motor/')
export function cargarMotor(base: string): Promise<Motor> {
  if (!promesa) promesa = iniciar(base);
  return promesa;
}

async function iniciar(base: string): Promise<Motor> {
  const url = base.replace(/\/?$/, '/');
  const modulo = await import(/* @vite-ignore */ url + 'astrolog.js');
  const M = await modulo.default({ locateFile: (nombre: string) => url + nombre });
  const f = M.cwrap('astrolog_carta_json', 'number',
    ['number','number','number','number','number','number','number','number','number','number']);
  const buf = M._malloc(MAX);
  return {
    calcular(e: EntradaCarta): CartaCruda {
      const n = f(e.mes, e.dia, e.anio, e.hora, e.zonaEste, e.lonEste, e.latNorte, e.casas, buf, MAX);
      if (n < 0) throw new Error('El motor no pudo calcular la carta (codigo ' + n + ')');
      return JSON.parse(M.UTF8ToString(buf)) as CartaCruda;
    },
  };
}
