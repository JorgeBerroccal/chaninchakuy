import { useNav } from '../lib/nav';
import { PILARES } from '../data/retos';
import { NIVELES } from '../data/escala';
import {
  diasParaTest, fechaCorta, pilaresPct, racha, totalLogros, totalRetos, ultimaMedicion, useEstado, type Medicion,
} from '../lib/store';
import { Encabezado } from '../components/Encabezado';
import { Icon } from '../components/Icon';

function Grafico({ meds }: { meds: Medicion[] }) {
  const W = 320;
  const H = 150;
  const pad = { l: 26, r: 12, t: 12, b: 24 };
  const iw = W - pad.l - pad.r;
  const ih = H - pad.t - pad.b;
  const y = (v: number) => pad.t + ih - ((v - 10) / 30) * ih;
  const x = (i: number) => (meds.length === 1 ? pad.l + iw / 2 : pad.l + (i / (meds.length - 1)) * iw);
  const bandas = [
    { a: 10, b: 19.5, c: '#FBF1EC' },
    { a: 19.5, b: 29.5, c: '#FDF6E7' },
    { a: 29.5, b: 40, c: '#FBEBC9' },
  ];
  const pts = meds.map((m, i) => `${x(i)},${y(m.puntaje)}`).join(' ');
  return (
    <svg width="100%" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Puntajes del test: ${meds.map((m) => m.puntaje).join(', ')}`}>
      {bandas.map((b) => (
        <rect key={b.a} x={pad.l} width={iw} y={y(b.b)} height={y(b.a) - y(b.b)} fill={b.c} />
      ))}
      {[10, 20, 30, 40].map((v) => (
        <g key={v}>
          <line x1={pad.l} x2={pad.l + iw} y1={y(v)} y2={y(v)} stroke="#EFE4D3" strokeWidth="1" />
          <text x={pad.l - 6} y={y(v) + 4} fontSize="11" textAnchor="end" fill="#5E4A3E">
            {v}
          </text>
        </g>
      ))}
      {meds.length > 1 && <polyline points={pts} fill="none" stroke="#2F6F7E" strokeWidth="2.5" strokeLinejoin="round" />}
      {meds.map((m, i) => (
        <g key={i}>
          <circle cx={x(i)} cy={y(m.puntaje)} r="5" fill="#2F6F7E" stroke="#fff" strokeWidth="2" />
          <text x={x(i)} y={y(m.puntaje) - 10} fontSize="12" fontWeight="700" textAnchor="middle" fill="#3B2418">
            {m.puntaje}
          </text>
          <text x={x(i)} y={H - 6} fontSize="11" textAnchor="middle" fill="#5E4A3E">
            {fechaCorta(m.fecha)}
          </text>
        </g>
      ))}
    </svg>
  );
}

export default function Progreso() {
  const { ir } = useNav();
  const e = useEstado();
  const u = ultimaMedicion(e);
  const primera = e.mediciones[0];
  const faltan = diasParaTest(e);
  const pil = pilaresPct(e);
  const dif = u && primera && e.mediciones.length > 1 ? u.puntaje - primera.puntaje : null;

  return (
    <div className="pantalla con-nav">
      <Encabezado
        id="wp"
        titulo="Mi progreso"
        sub="Así vas subiendo, escalón a escalón"
        derecha={
          <button className="icono-btn" aria-label="Ajustes y mis datos" onClick={() => ir('ajustes')}>
            <Icon name="gear" />
          </button>
        }
      />
      <div className="contenido">
        <section className="tarjeta">
          <p className="etiqueta">Test de autoestima · Rosenberg</p>
          {u ? (
            <>
              <div className="fila" style={{ alignItems: 'baseline', gap: 8, marginTop: 4 }}>
                <span style={{ fontFamily: 'var(--display)', fontSize: 40, fontWeight: 700 }}>{u.puntaje}</span>
                <span className="muted">/ 40 · {NIVELES.find((n) => n.id === u.nivel)?.nombre}</span>
              </div>
              {dif !== null && (
                <p className="peq" style={{ fontWeight: 700, color: dif >= 0 ? 'var(--teal)' : 'var(--tinta-2)' }}>
                  {dif > 0 ? `+${dif}` : dif} desde el inicio
                </p>
              )}
              <div style={{ marginTop: 8 }}>
                <Grafico meds={e.mediciones} />
              </div>
            </>
          ) : (
            <p className="muted" style={{ marginTop: 6 }}>
              Aún no haces tu test inicial.
            </p>
          )}
        </section>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8 }}>
          {[
            { v: racha(e), t: 'días de racha', ic: 'flame' },
            { v: totalLogros(e), t: 'logros anotados', ic: 'book' },
            { v: totalRetos(e), t: 'retos cumplidos', ic: 'flag' },
          ].map((s) => (
            <div key={s.t} className="tarjeta" style={{ padding: 12, textAlign: 'center' }}>
              <span style={{ color: 'var(--terracota)' }}>
                <Icon name={s.ic} size={18} />
              </span>
              <p style={{ fontFamily: 'var(--display)', fontSize: 24, fontWeight: 700 }}>{s.v}</p>
              <p style={{ fontSize: 12, color: 'var(--tinta-2)', lineHeight: 1.25 }}>{s.t}</p>
            </div>
          ))}
        </div>

        <section className="tarjeta">
          <h2 className="titulo-seccion">Mis 4 pilares</h2>
          <p className="peq muted">Retos cumplidos en las últimas 4 semanas</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 10 }}>
            {PILARES.map((p) => (
              <div key={p}>
                <div className="fila entre peq">
                  <strong>{p}</strong>
                  <span className="muted">{pil[p]}%</span>
                </div>
                <div className="barra" style={{ marginTop: 4 }}>
                  <div style={{ width: `${pil[p]}%`, background: 'var(--terracota)' }} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="tarjeta ocre fila" style={{ gap: 12 }}>
          <span className="check" style={{ width: 42, height: 42, background: '#fff', color: 'var(--terracota)' }}>
            <Icon name="calendar" size={20} />
          </span>
          <div style={{ flex: 1 }}>
            <p className="peq muted">Próximo test</p>
            <strong style={{ fontFamily: 'var(--display)', fontSize: 17 }}>
              {!u ? 'Hazlo hoy' : faltan === 0 ? '¡Ya te toca!' : `en ${faltan} ${faltan === 1 ? 'día' : 'días'}`}
            </strong>
          </div>
          {(!u || faltan === 0) && (
            <button className="btn" style={{ width: 'auto', minHeight: 42 }} onClick={() => ir('test')}>
              Hacer test
            </button>
          )}
        </section>

        <button className="btn claro" onClick={() => ir('ajustes')}>
          <Icon name="download" size={18} /> Mis datos y ajustes
        </button>
      </div>
    </div>
  );
}
