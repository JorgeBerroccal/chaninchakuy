import { useEffect, useState } from 'react';
import { useNav } from '../lib/nav';
import { entradaDe, guardarDiario, hoy, nombreDia, useEstado } from '../lib/store';
import { Encabezado } from '../components/Encabezado';
import { Carita, Icon } from '../components/Icon';

const ANIMOS = ['Muy mal', 'Mal', 'Regular', 'Bien', 'Muy bien'];

export default function Diario() {
  const { aviso } = useNav();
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const yaGuardado = !!entrada && entrada.logros.length > 0;
  const hayTexto = logros.some((l) => l.trim());

  const guardar = () => {
    guardarDiario(dia, logros, animo);
    aviso(yaGuardado ? 'Diario actualizado' : '¡Guardado! +10 pts');
  };

  const anteriores = e.diario.filter((d) => d.dia !== dia && d.logros.length > 0).slice(0, 14);

  return (
    <div className="pantalla con-nav">
      <Encabezado id="wd" titulo="Diario de logros" sub="Anota 3 cosas que hiciste bien hoy" />
      <div className="contenido">
        <section className="tarjeta" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {logros.map((l, i) => (
            <div key={i} className="fila">
              <span className="check" style={{ background: l.trim() ? 'var(--teal)' : 'var(--teal-claro)', color: l.trim() ? '#fff' : 'var(--teal)', fontWeight: 700, fontSize: 13 }}>
                {i + 1}
              </span>
              <input
                className="input"
                aria-label={`Logro ${i + 1}`}
                value={l}
                maxLength={120}
                placeholder={['Ej.: Terminé mi informe a tiempo', 'Ej.: Ayudé a un compañero', 'Ej.: Salí a correr'][i] ?? 'Otro logro'}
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
              <Icon name="plus" size={16} stroke={3} /> Agregar otro
            </button>
          )}
        </section>

        <section className="tarjeta">
          <h2 className="titulo-seccion">¿Cómo te sientes?</h2>
          <div className="fila entre" style={{ marginTop: 10 }} role="radiogroup" aria-label="Ánimo">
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
                    background: on ? 'var(--ocre-claro)' : '#fff', color: on ? 'var(--terracota)' : 'var(--tinta-2)',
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
          {yaGuardado ? 'Actualizar mis logros' : 'Guardar mis logros'}
        </button>

        <h2 className="titulo-seccion" style={{ marginTop: 6 }}>Días anteriores</h2>
        {anteriores.length === 0 && <p className="peq muted">Aquí verás tus logros de los días pasados.</p>}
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
                <strong>{nombreDia(d.dia)}</strong>
              </span>
              <span className="peq muted fila" style={{ gap: 6 }}>
                {d.animo && <Carita valor={d.animo} size={20} />}
                {d.logros.length} {d.logros.length === 1 ? 'logro' : 'logros'}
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
