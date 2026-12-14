import { useNav } from '../lib/nav';
import { NIVELES } from '../data/escala';
import { useEstado } from '../lib/store';
import { Encabezado } from '../components/Encabezado';
import { Icon } from '../components/Icon';
import { Ayuda } from '../components/Ayuda';

export default function Resultado() {
  const { ir } = useNav();
  const e = useEstado();
  const m = e.mediciones[e.mediciones.length - 1];
  const prev = e.mediciones[e.mediciones.length - 2];
  if (!m) return null;
  const nivel = NIVELES.find((n) => n.id === m.nivel)!;
  const pct = ((m.puntaje - 10) / 30) * 100;
  const dif = prev ? m.puntaje - prev.puntaje : null;

  return (
    <div className="pantalla">
      <Encabezado id="wres" titulo="Tu resultado" sub="Test de autoestima · Rosenberg" />
      <div className="contenido">
        <section className="tarjeta" style={{ textAlign: 'center' }}>
          <p className="etiqueta" style={{ justifyContent: 'center' }}>
            {prev ? 'Tu nuevo escalón' : 'Tu escalón de inicio'}
          </p>
          <p style={{ fontFamily: 'var(--display)', fontSize: 52, fontWeight: 700, lineHeight: 1.1, marginTop: 6 }}>
            {m.puntaje}
            <span style={{ fontSize: 20, color: 'var(--tinta-2)' }}> / 40</span>
          </p>
          <p style={{ fontFamily: 'var(--display)', fontSize: 18, fontWeight: 700, color: 'var(--terracota)' }}>{nivel.nombre}</p>
          {dif !== null && (
            <p className="peq" style={{ marginTop: 4, fontWeight: 700, color: dif >= 0 ? 'var(--teal)' : 'var(--tinta-2)' }}>
              {dif > 0 ? `+${dif} desde tu test anterior` : dif === 0 ? 'Igual que tu test anterior' : `${dif} desde tu test anterior`}
            </p>
          )}
          <div style={{ position: 'relative', marginTop: 16 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '10fr 10fr 11fr', gap: 3 }}>
              {NIVELES.map((n, i) => (
                <div
                  key={n.id}
                  style={{
                    height: 12,
                    background: ['var(--terracota-claro)', 'var(--ocre-claro)', 'var(--ocre)'][i],
                    borderRadius: i === 0 ? '6px 0 0 6px' : i === 2 ? '0 6px 6px 0' : 0,
                  }}
                />
              ))}
            </div>
            <span
              aria-hidden="true"
              style={{ position: 'absolute', top: -5, left: `calc(${pct}% - 11px)`, width: 22, height: 22, borderRadius: '50%', background: 'var(--teal)', border: '3px solid #fff' }}
            />
            <div className="fila entre peq muted" style={{ marginTop: 6 }}>
              {NIVELES.map((n) => (
                <span key={n.id}>
                  {n.nombre} {n.rango}
                </span>
              ))}
            </div>
          </div>
          <p className="peq muted" style={{ marginTop: 12 }}>
            No es una nota: es tu punto de partida. Desde aquí empiezas a subir.
          </p>
        </section>

        <section className="tarjeta ocre">
          <h2 className="titulo-seccion">Tu plan para empezar</h2>
          <ul className="lista" style={{ marginTop: 10 }}>
            {['Anota 3 logros cada noche', 'Cumple un reto pequeño al día', 'Conversa con Yachay cuando te critiques', 'Repite este test en 4 semanas'].map((t) => (
              <li key={t} className="fila">
                <span className="check">
                  <Icon name="check" size={14} stroke={3} />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </section>

        <Ayuda />
        <p className="peq muted" style={{ textAlign: 'center' }}>
          Resultado orientativo, no es un diagnóstico.
        </p>
        <button className="btn" onClick={() => ir('inicio')}>
          Ir a mi inicio
        </button>
      </div>
    </div>
  );
}
