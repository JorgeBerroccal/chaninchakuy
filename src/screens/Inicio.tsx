import { useNav } from '../lib/nav';
import { FRASES } from '../data/retos';
import {
  alternarReto, diasParaTest, entradaDe, escalon, hoy, puntos, racha, retoCumplido, retosDelDia, useEstado,
} from '../lib/store';
import { Encabezado } from '../components/Encabezado';
import { Escalonado, Icon } from '../components/Icon';
import { Escalera } from '../components/Escalera';

export default function Inicio() {
  const { ir, aviso } = useNav();
  const e = useEstado();
  const nombre = e.perfil?.nombre ?? '';
  const pts = puntos(e);
  const esc = escalon(pts);
  const dia = hoy();
  const reto = retosDelDia(dia)[0];
  const hecho = retoCumplido(reto.id, dia);
  const logros = entradaDe(dia)?.logros ?? [];
  const sinTest = e.mediciones.length === 0;
  const faltan = diasParaTest(e);
  const frase = FRASES[new Date().getDate() % FRASES.length];
  const r = racha(e);

  return (
    <div className="pantalla con-nav">
      <Encabezado
        id="wi"
        izquierda={<span className="avatar" aria-hidden="true">{nombre.charAt(0).toUpperCase()}</span>}
        titulo={`Allinllachu, ${nombre}`}
        sub="¿Cómo estás hoy?"
        derecha={
          <span className="pastilla" aria-label={`Racha de ${r} días`}>
            <Icon name="flame" size={16} fill="#A63D24" stroke={0} />
            {r} {r === 1 ? 'día' : 'días'}
          </span>
        }
      />
      <div className="contenido">
        {(sinTest || faltan === 0) && (
          <button className="tarjeta teal fila" style={{ textAlign: 'left', border: 'none' }} onClick={() => ir('test')}>
            <span className="check" style={{ background: '#fff', width: 38, height: 38 }}>
              <Icon name="list" size={18} />
            </span>
            <span style={{ flex: 1 }}>
              <strong style={{ display: 'block', color: 'var(--teal-osc)' }}>{sinTest ? 'Haz tu test inicial' : 'Toca repetir tu test'}</strong>
              <span className="peq" style={{ color: 'var(--teal-osc)' }}>
                {sinTest ? 'Es tu punto de partida' : 'Ya pasaron 4 semanas: mira cuánto subiste'}
              </span>
            </span>
            <Icon name="next" />
          </button>
        )}

        <section className="tarjeta fila" style={{ gap: 14 }}>
          <Escalera n={esc.n} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <p className="etiqueta">Tu escalón</p>
            <h2 style={{ fontSize: 17, marginTop: 3 }}>
              {esc.n} · {esc.nombre}
            </h2>
            <p className="peq muted" style={{ margin: '4px 0 6px' }}>
              {esc.max ? `${pts} puntos · ¡cima alcanzada!` : `${esc.enEscalon} / ${esc.meta} puntos`}
            </p>
            <div className="barra">
              <div style={{ width: `${(esc.enEscalon / esc.meta) * 100}%` }} />
            </div>
          </div>
        </section>

        <section className="tarjeta ocre">
          <p className="etiqueta terracota">
            <Icon name="flag" size={14} stroke={2.5} />
            Reto de hoy
          </p>
          <h2 style={{ fontSize: 17, marginTop: 6 }}>{reto.titulo}</h2>
          <div className="fila" style={{ gap: 6, marginTop: 8 }}>
            <span className="chip">+{reto.pts} pts</span>
            <span className="chip suave">{reto.pilar}</span>
          </div>
          <button
            className={hecho ? 'btn teal' : 'btn'}
            style={{ marginTop: 12 }}
            onClick={() => {
              alternarReto(reto);
              if (!hecho) aviso(`¡Cumplido! +${reto.pts} pts`);
            }}
          >
            {hecho ? (
              <>
                <Icon name="check" stroke={3} /> ¡Cumplido! +{reto.pts} pts
              </>
            ) : (
              'Lo cumplí'
            )}
          </button>
        </section>

        <section className="tarjeta">
          <div className="fila entre">
            <h2 className="titulo-seccion">Logros de hoy</h2>
            <span className="peq muted" style={{ fontWeight: 600 }}>
              {Math.min(logros.length, 3)} de 3
            </span>
          </div>
          {logros.length > 0 ? (
            <ul className="lista" style={{ marginTop: 10 }}>
              {logros.map((l, i) => (
                <li key={i} className="fila" style={{ fontSize: 14 }}>
                  <span className="check">
                    <Icon name="check" size={14} stroke={3} />
                  </span>
                  {l}
                </li>
              ))}
            </ul>
          ) : (
            <p className="peq muted" style={{ marginTop: 6 }}>
              Aún no anotas logros hoy. ¿Qué hiciste bien?
            </p>
          )}
          <button className="btn fantasma" style={{ justifyContent: 'flex-start', padding: 0, minHeight: 46 }} onClick={() => ir('diario')}>
            <span className="check" style={{ background: 'none', border: '2px dashed #D9B99B', color: 'var(--terracota)' }}>
              <Icon name="plus" size={14} stroke={3} />
            </span>
            Anotar {logros.length ? 'otro ' : ''}logro
          </button>
        </section>

        <section className="tarjeta teal fila" style={{ gap: 12 }}>
          <span style={{ color: 'var(--teal)' }}>
            <Escalonado size={30} />
          </span>
          <p style={{ fontSize: 14, fontWeight: 500, color: 'var(--teal-osc)' }}>{frase}</p>
        </section>
      </div>
    </div>
  );
}
