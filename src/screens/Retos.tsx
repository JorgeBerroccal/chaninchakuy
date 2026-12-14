import { useState } from 'react';
import { useNav } from '../lib/nav';
import { RETOS_SEMANA, type Reto } from '../data/retos';
import { alternarReto, hoy, insignias, progresoSemanal, puntos, retoCumplido, retosDelDia, useEstado } from '../lib/store';
import { Encabezado } from '../components/Encabezado';
import { Icon } from '../components/Icon';

const ICONO_PILAR: Record<string, string> = {
  'Me conozco': 'eye',
  'Me acepto': 'heart',
  'Confío en mí': 'star',
  'Me respeto': 'shield',
};

export default function Retos() {
  const { aviso } = useNav();
  const e = useEstado();
  const [pestana, setPestana] = useState<'hoy' | 'semana'>('hoy');
  const dia = hoy();
  const lista: Reto[] = pestana === 'hoy' ? retosDelDia(dia) : RETOS_SEMANA;
  const ins = insignias(e);
  const ganadas = ins.filter((i) => i.ganada).length;

  return (
    <div className="pantalla con-nav">
      <Encabezado id="wre" titulo="Retos" sub="Pequeñas promesas que te cumples" derecha={<span className="pastilla">{puntos(e)} pts</span>} />
      <div className="contenido">
        <div className="segmento" role="tablist" style={{ background: 'var(--crema)', borderRadius: 22, padding: 4, flexWrap: 'nowrap' }}>
          {(['hoy', 'semana'] as const).map((p) => (
            <button
              key={p}
              role="tab"
              aria-selected={pestana === p}
              aria-pressed={pestana === p}
              style={{ flex: 1, border: 'none', background: pestana === p ? '#fff' : 'transparent' }}
              onClick={() => setPestana(p)}
            >
              {p === 'hoy' ? 'Hoy' : 'Esta semana'}
            </button>
          ))}
        </div>

        {lista.map((r) => {
          const hecho = retoCumplido(r.id, dia);
          const sem = pestana === 'semana' ? progresoSemanal(r.id, e) : null;
          const puede = !sem || sem.actual >= sem.meta || hecho;
          return (
            <button
              key={r.id}
              className="tarjeta fila"
              aria-pressed={hecho}
              disabled={!puede}
              onClick={() => {
                alternarReto(r);
                if (!hecho) aviso(`¡Cumplido! +${r.pts} pts`);
              }}
              style={{
                textAlign: 'left', width: '100%', gap: 12, opacity: puede ? 1 : 0.85,
                background: hecho ? '#EAF3F4' : '#fff', borderColor: hecho ? '#B7D3D7' : 'var(--arena)',
              }}
            >
              <span className="check" style={{ width: 40, height: 40, background: 'var(--terracota-claro)', color: 'var(--terracota-osc)' }}>
                <Icon name={ICONO_PILAR[r.pilar]} size={19} />
              </span>
              <span style={{ flex: 1, minWidth: 0 }}>
                <strong style={{ display: 'block', fontSize: 15, textDecoration: hecho ? 'line-through' : 'none', textDecorationColor: '#9CC3C9' }}>{r.titulo}</strong>
                <span className="peq muted">
                  {r.pilar} · <strong style={{ color: 'var(--terracota)' }}>+{r.pts} pts</strong>
                  {sem && !hecho && ` · ${Math.min(sem.actual, sem.meta)}/${sem.meta}`}
                </span>
                {sem && !hecho && (
                  <div className="barra" style={{ marginTop: 6 }}>
                    <div style={{ width: `${Math.min(100, (sem.actual / sem.meta) * 100)}%` }} />
                  </div>
                )}
              </span>
              <span
                aria-hidden="true"
                style={{
                  width: 30, height: 30, borderRadius: '50%', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: hecho ? 'var(--teal)' : '#fff', border: `2px solid ${hecho ? 'var(--teal)' : '#D9B99B'}`, color: '#fff',
                }}
              >
                {hecho && <Icon name="check" size={16} stroke={3} />}
              </span>
            </button>
          );
        })}
        {pestana === 'semana' && <p className="peq muted">Los retos semanales se activan cuando alcanzas la meta.</p>}

        <div className="fila entre" style={{ marginTop: 8 }}>
          <h2 className="titulo-seccion">Insignias</h2>
          <span className="peq muted" style={{ fontWeight: 600 }}>
            {ganadas} de {ins.length}
          </span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8 }}>
          {ins.map((i) => (
            <div
              key={i.id}
              className="tarjeta"
              style={{ padding: 10, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, background: i.ganada ? 'var(--ocre-claro)' : '#fff', opacity: i.ganada ? 1 : 0.55 }}
            >
              <span
                className="check"
                style={{ width: 40, height: 40, background: i.ganada ? 'var(--ocre)' : 'var(--arena)', color: i.ganada ? 'var(--tinta)' : 'var(--tinta-2)' }}
              >
                <Icon name={i.ganada ? 'trophy' : 'lock'} size={19} />
              </span>
              <strong style={{ fontSize: 12.5, lineHeight: 1.2 }}>{i.nombre}</strong>
              <span style={{ fontSize: 11.5, lineHeight: 1.25, color: 'var(--tinta-2)' }}>{i.detalle}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
