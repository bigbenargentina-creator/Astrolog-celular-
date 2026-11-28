// Dibuja la rueda. Recibe la carta ya calculada; no calcula nada.
import type { CartaLista } from '../motor/calcularCarta.ts';
import { construirRueda } from './geometria.ts';
import { COLOR, R } from './tema.ts';

const FUENTE = "'Noto Sans Symbols 2','Noto Sans Symbols','Segoe UI Symbol','Apple Symbols','DejaVu Sans',sans-serif";
const TEXTO = { textAnchor: 'middle' as const, dominantBaseline: 'central' as const };

export function Zodiaco({ carta }: { carta: CartaLista }) {
  const d = construirRueda(carta);
  const L = (l: { x1: number; y1: number; x2: number; y2: number; color: string; w: number }, k: string) =>
    <line key={k} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} stroke={l.color} strokeWidth={l.w} />;
  return (
    <svg viewBox="-346 -346 692 692" role="img" aria-label="Zodíaco con casas y planetas"
         style={{ display: 'block', width: '100%', height: '100%', fontFamily: FUENTE }}>
      <circle r={R.exterior} fill="none" stroke={COLOR.linea} strokeWidth={1.4} />
      <circle r={R.signosInt} fill="none" stroke={COLOR.linea} strokeWidth={1.2} />
      <circle r={R.bandaInt} fill="none" stroke={COLOR.linea} strokeWidth={1.2} />
      <circle r={R.casasInt} fill="none" stroke={COLOR.tenue} strokeWidth={1.2} />
      {d.marcas.map((l, i) => L(l, 'm' + i))}
      {d.divisores.map((l, i) => L(l, 'd' + i))}
      {d.signos.map((s, i) => (
        <text key={'s' + i} x={s.x} y={s.y} {...TEXTO} fontSize={30} fill={s.color}
              transform={`rotate(${s.giro} ${s.x} ${s.y})`}>{s.t}</text>))}
      {d.cuspides.map((l, i) => L(l, 'c' + i))}
      {d.numerosCasa.map((n, i) => (
        <text key={'n' + i} x={n.x} y={n.y} {...TEXTO} fontSize={15} fill={n.color}>{n.t}</text>))}
      {d.marcasPlanetas.map((l, i) => L(l, 'p' + i))}
      {d.planetas.map(p => (
        <text key={'g' + p.id} x={p.x} y={p.y} {...TEXTO} fontSize={26} fill={p.color}>{p.t}</text>))}
      {[d.asc, d.mc].map(t => (
        <text key={t.t} x={t.x} y={t.y} {...TEXTO} fontSize={14} fontWeight={600} fill={t.color}
              stroke={COLOR.fondo} strokeWidth={5} paintOrder="stroke">{t.t}</text>))}
    </svg>
  );
}
