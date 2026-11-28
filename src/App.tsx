// Solo arma la pantalla. Por ahora: la rueda con la carta de ejemplo, de borde a borde.
import { Zodiaco } from './zodiaco/Zodiaco.tsx';
import { useCarta } from './estado/useCarta.ts';

export default function App() {
  const { carta, error } = useCarta();
  return (
    <main style={{ background: '#000', color: '#f2f2f7', minHeight: '100dvh', display: 'grid', placeItems: 'center' }}>
      {error && <p style={{ padding: 16 }}>Error del motor: {error}</p>}
      {!carta && !error && <p>Calculando…</p>}
      {carta && <div style={{ width: 'min(100vw, 100dvh)', aspectRatio: '1' }}><Zodiaco carta={carta} /></div>}
    </main>
  );
}
