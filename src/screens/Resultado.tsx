import { useNav } from '../lib/nav';
import { NIVELES } from '../data/escala';
import { useEstado } from '../lib/store';
import { f, useT } from '../i18n';
import { Encabezado } from '../components/Encabezado';
import { Icon } from '../components/Icon';
import { Ayuda } from '../components/Ayuda';

export default function Resultado() {
  const { ir } = useNav();
  const t = useT();
  const e = useEstado();
  const m = e.mediciones[e.mediciones.length - 1];
  const prev = e.mediciones[e.mediciones.length - 2];
  if (!m) return null;
  const pct = ((m.puntaje - 10) / 30) * 100;
  const dif = prev ? m.puntaje - prev.puntaje : null;

  return (
    <div className="pantalla">
      <Encabezado id="wres" titulo={t.resultado.titulo} sub={t.resultado.sub} />
      <div className="contenido">
        <section className="tarjeta" style={{ textAlign: 'center' }}>
          <p className="etiqueta" style={{ justifyContent: 'center' }}>
            {prev ? t.resultado.nuevo : t.resultado.inicio}
          </p>
          <p style={{ fontFamily: 'var(--display)', fontSize: 52, fontWeight: 700, lineHeight: 1.1, marginTop: 6 }}>
            {m.puntaje}
            <span style={{ fontSize: 20, color: 'var(--tinta-2)' }}> / 40</span>
          </p>
          <p style={{ fontFamily: 'var(--display)', fontSize: 18, fontWeight: 700, color: 'var(--terracota)' }}>{t.niveles[m.nivel]}</p>
          {dif !== null && (
            <p className="peq" style={{ marginTop: 4, fontWeight: 700, color: dif >= 0 ? 'var(--teal)' : 'var(--tinta-2)' }}>
              {dif > 0 ? f(t.resultado.mas, { n: dif }) : dif === 0 ? t.resultado.igual : f(t.resultado.menos, { n: dif })}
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
              style={{ position: 'absolute', top: -5, left: `calc(${pct}% - 11px)`, width: 22, height: 22, borderRadius: '50%', background: 'var(--teal-btn)', border: '3px solid var(--superficie)' }}
            />
            <div className="fila entre peq muted" style={{ marginTop: 6 }}>
              {NIVELES.map((n) => (
                <span key={n.id}>
                  {t.niveles[n.id]} {n.rango}
                </span>
              ))}
            </div>
          </div>
          <p className="peq muted" style={{ marginTop: 12 }}>
            {t.resultado.nota}
          </p>
        </section>

        <section className="tarjeta ocre">
          <h2 className="titulo-seccion">{t.resultado.plan}</h2>
          <ul className="lista" style={{ marginTop: 10 }}>
            {t.resultado.planItems.map((x) => (
              <li key={x} className="fila">
                <span className="check">
                  <Icon name="check" size={14} stroke={3} />
                </span>
                {x}
              </li>
            ))}
          </ul>
        </section>

        <Ayuda />
        <p className="peq muted" style={{ textAlign: 'center' }}>
          {t.resultado.orientativo}
        </p>
        <button className="btn" onClick={() => ir('inicio')}>
          {t.resultado.irInicio}
        </button>
      </div>
    </div>
  );
}
