import { useState } from 'react';
import { useNav } from '../lib/nav';
import { N_ITEMS, puntaje } from '../data/escala';
import { f, useT } from '../i18n';
import { guardarMedicion, getEstado } from '../lib/store';
import { Encabezado } from '../components/Encabezado';
import { Icon } from '../components/Icon';

export default function Test() {
  const { ir, atras } = useNav();
  const t = useT();
  const [paso, setPaso] = useState(-1);
  const [resp, setResp] = useState<(number | null)[]>(Array(N_ITEMS).fill(null));
  const primera = getEstado().mediciones.length === 0;

  const actual = paso >= 0 ? resp[paso] : null;
  const ultimo = paso === N_ITEMS - 1;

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
        <Encabezado id="wt" volver={!primera} titulo={t.test.titulo} sub={t.test.antes} />
        <div className="contenido" style={{ gap: 14 }}>
          <h2 style={{ fontSize: 22 }}>{primera ? t.test.tituloPrimera : t.test.tituloOtra}</h2>
          <p className="muted">{t.test.intro}</p>
          <ul className="lista tarjeta" style={{ gap: 12 }}>
            {['list', 'clock', 'heart', 'lock'].map((ic, i) => (
              <li key={ic} className="fila">
                <span className="check">
                  <Icon name={ic} size={15} />
                </span>
                {t.test.puntos[i]}
              </li>
            ))}
          </ul>
          <button className="btn" onClick={() => setPaso(0)}>
            {t.test.comenzar}
          </button>
          {!primera && (
            <button className="btn fantasma" onClick={atras}>
              {t.test.ahoraNo}
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="pantalla">
      <Encabezado id="wt2" titulo={t.test.titulo} sub={f(t.test.preguntaDe, { n: paso + 1, total: N_ITEMS })} />
      <div className="contenido" style={{ gap: 16 }}>
        <div className="fila" aria-hidden="true" style={{ alignItems: 'flex-end', gap: 4, height: 28 }}>
          {resp.map((_, i) => (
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
        <p className="etiqueta">{f(t.test.pregunta, { n: paso + 1 })}</p>
        <h2 style={{ fontSize: 20, minHeight: 84 }}>{t.test.items[paso]}</h2>
        <div role="radiogroup" aria-label={t.test.respuesta} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {t.test.opciones.map((o, k) => (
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
            {t.test.anterior}
          </button>
          {ultimo ? (
            <button className="btn" style={{ flex: 1.4 }} disabled={actual === null} onClick={terminar}>
              {t.test.verResultado}
            </button>
          ) : (
            <button className="btn" style={{ flex: 1.4 }} disabled={actual === null} onClick={() => setPaso(paso + 1)}>
              {t.test.siguiente}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
