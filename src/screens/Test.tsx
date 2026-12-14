import { useState } from 'react';
import { useNav } from '../lib/nav';
import { ITEMS, OPCIONES, puntaje } from '../data/escala';
import { guardarMedicion, getEstado } from '../lib/store';
import { Encabezado } from '../components/Encabezado';
import { Icon } from '../components/Icon';

export default function Test() {
  const { ir, atras } = useNav();
  const [paso, setPaso] = useState(-1);
  const [resp, setResp] = useState<(number | null)[]>(Array(ITEMS.length).fill(null));
  const primera = getEstado().mediciones.length === 0;

  const actual = paso >= 0 ? resp[paso] : null;
  const ultimo = paso === ITEMS.length - 1;

  const elegir = (k: number) => {
    const n = resp.slice();
    n[paso] = k;
    setResp(n);
    if (!ultimo) window.setTimeout(() => setPaso((p) => (p === paso ? p + 1 : p)), 260);
  };

  const terminar = () => {
    if (resp.some((r) => r === null)) return;
    const r = resp as number[];
    guardarMedicion(r, puntaje(r));
    ir('resultado', { reemplazar: true });
  };

  if (paso < 0) {
    return (
      <div className="pantalla">
        <Encabezado id="wt" volver={!primera} titulo="Test de autoestima" sub="Antes de empezar" />
        <div className="contenido" style={{ gap: 14 }}>
          <h2 style={{ fontSize: 22 }}>{primera ? 'Conozcamos tu punto de partida' : 'Veamos cuánto has subido'}</h2>
          <p className="muted">Es la Escala de Autoestima de Rosenberg. La repetirás cada 4 semanas para ver cuánto has subido.</p>
          <ul className="lista tarjeta" style={{ gap: 12 }}>
            {[
              ['list', '10 preguntas'],
              ['clock', 'Unos 2 minutos'],
              ['heart', 'No hay respuestas buenas ni malas'],
              ['lock', 'Solo tú ves tus respuestas'],
            ].map(([ic, t]) => (
              <li key={t} className="fila">
                <span className="check">
                  <Icon name={ic} size={15} />
                </span>
                {t}
              </li>
            ))}
          </ul>
          <button className="btn" onClick={() => setPaso(0)}>
            Comenzar
          </button>
          {!primera && (
            <button className="btn fantasma" onClick={atras}>
              Ahora no
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="pantalla">
      <Encabezado id="wt2" titulo="Test de autoestima" sub={`Pregunta ${paso + 1} de ${ITEMS.length}`} />
      <div className="contenido" style={{ gap: 16 }}>
        <div className="fila" aria-hidden="true" style={{ alignItems: 'flex-end', gap: 4, height: 28 }}>
          {ITEMS.map((_, i) => (
            <span
              key={i}
              style={{
                flex: 1,
                height: 8 + i * 2,
                borderRadius: 2,
                background: i === paso ? 'var(--ocre)' : resp[i] !== null ? 'var(--teal)' : 'var(--arena)',
              }}
            />
          ))}
        </div>
        <p className="etiqueta">Pregunta {paso + 1}</p>
        <h2 style={{ fontSize: 20, minHeight: 84 }}>{ITEMS[paso].texto}</h2>
        <div role="radiogroup" aria-label="Respuesta" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {OPCIONES.map((o, k) => (
            <button key={o} role="radio" aria-checked={actual === k} className="opcion" onClick={() => elegir(k)}>
              <span className="anillo">
                <span />
              </span>
              {o}
            </button>
          ))}
        </div>
        <div className="fila" style={{ marginTop: 6 }}>
          <button className="btn claro" style={{ flex: 1 }} onClick={() => setPaso(paso - 1)}>
            Anterior
          </button>
          {ultimo ? (
            <button className="btn" style={{ flex: 1.4 }} disabled={actual === null} onClick={terminar}>
              Ver mi resultado
            </button>
          ) : (
            <button className="btn" style={{ flex: 1.4 }} disabled={actual === null} onClick={() => setPaso(paso + 1)}>
              Siguiente
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
