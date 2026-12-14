import { useEffect, useState } from 'react';
import { useNav } from '../lib/nav';
import { entradaDe, guardarDiario, hoy, useEstado } from '../lib/store';
import { f, nombreDia, useT } from '../i18n';
import { Encabezado } from '../components/Encabezado';
import { Carita, Icon } from '../components/Icon';

export default function Diario() {
  const { aviso } = useNav();
  const t = useT();
  const ANIMOS = t.diario.animos;
  const e = useEstado();
  const dia = hoy();
  const entrada = entradaDe(dia);
  const [logros, setLogros] = useState<string[]>(['', '', '']);
  const [animo, setAnimo] = useState<number | null>(null);
  const [abierto, setAbierto] = useState<string | null>(null);

  useEffect(() => {
    const l = entrada?.logros ?? [];
    setLogros(l.length >= 3 ? [...l] : [...l, ...Array(3 - l.length).fill('')]);
    setAnimo(entrada?.animo ?? null);
  }, []);

  const yaGuardado = !!entrada && entrada.logros.length > 0;
  const hayTexto = logros.some((l) => l.trim());

  const guardar = () => {
    guardarDiario(dia, logros, animo);
    aviso(yaGuardado ? t.diario.actualizado : t.diario.guardado);
  };

  const anteriores = e.diario.filter((d) => d.dia !== dia && d.logros.length > 0).slice(0, 14);

  return (
    <div className="pantalla con-nav">
      <Encabezado id="wd" titulo={t.diario.titulo} sub={t.diario.sub} />
      <div className="contenido">
        <section className="tarjeta" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {logros.map((l, i) => (
            <div key={i} className="fila">
              <span className="check" style={{ background: l.trim() ? 'var(--teal-btn)' : 'var(--teal-claro)', color: l.trim() ? 'var(--teal-btn-texto)' : 'var(--teal)', fontWeight: 700, fontSize: 13 }}>
                {i + 1}
              </span>
              <input
                className="input"
                aria-label={f(t.diario.logro, { n: i + 1 })}
                value={l}
                maxLength={120}
                placeholder={t.diario.ejemplos[i] ?? t.diario.otro}
                onChange={(ev) => {
                  const n = logros.slice();
                  n[i] = ev.target.value;
                  setLogros(n);
                }}
              />
            </div>
          ))}
          {logros.length < 6 && (
            <button className="btn fantasma" style={{ minHeight: 40, justifyContent: 'flex-start', padding: 0 }} onClick={() => setLogros([...logros, ''])}>
              <Icon name="plus" size={16} stroke={3} /> {t.diario.agregar}
            </button>
          )}
        </section>

        <section className="tarjeta">
          <h2 className="titulo-seccion">{t.diario.animo}</h2>
          <div className="fila entre" style={{ marginTop: 10 }} role="radiogroup" aria-label={t.diario.animo}>
            {ANIMOS.map((a, i) => {
              const v = i + 1;
              const on = animo === v;
              return (
                <button
                  key={a}
                  role="radio"
                  aria-checked={on}
                  aria-label={a}
                  onClick={() => setAnimo(on ? null : v)}
                  style={{
                    width: 54, height: 54, borderRadius: 16, border: on ? '2px solid var(--terracota)' : '1.5px solid var(--arena-2)',
                    background: on ? 'var(--ocre-claro)' : 'var(--superficie)', color: on ? 'var(--terracota)' : 'var(--tinta-2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}
                >
                  <Carita valor={v} />
                </button>
              );
            })}
          </div>
          {animo && <p className="peq muted" style={{ marginTop: 6, textAlign: 'center' }}>{ANIMOS[animo - 1]}</p>}
        </section>

        <button className="btn" disabled={!hayTexto} onClick={guardar}>
          {yaGuardado ? t.diario.actualizar : t.diario.guardar}
        </button>

        <h2 className="titulo-seccion" style={{ marginTop: 6 }}>{t.diario.anteriores}</h2>
        {anteriores.length === 0 && <p className="peq muted">{t.diario.sinAnteriores}</p>}
        {anteriores.map((d) => (
          <section key={d.dia} className="tarjeta" style={{ padding: 0 }}>
            <button
              className="fila entre"
              style={{ width: '100%', border: 'none', background: 'none', padding: '12px 14px', textAlign: 'left' }}
              aria-expanded={abierto === d.dia}
              onClick={() => setAbierto(abierto === d.dia ? null : d.dia)}
            >
              <span className="fila">
                <span className="check">
                  <Icon name="book" size={14} />
                </span>
                <strong>{nombreDia(t, d.dia)}</strong>
              </span>
              <span className="peq muted fila" style={{ gap: 6 }}>
                {d.animo && <Carita valor={d.animo} size={20} />}
                {d.logros.length} {d.logros.length === 1 ? t.diario.logroUno : t.diario.logroVarios}
              </span>
            </button>
            {abierto === d.dia && (
              <ul className="lista" style={{ padding: '0 14px 12px 50px', gap: 4 }}>
                {d.logros.map((l, i) => (
                  <li key={i} className="peq">
                    • {l}
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
