import { useNav } from '../lib/nav';
import { alternarReto, diasParaTest, entradaDe, escalon, hoy, puntos, racha, retoCumplido, retosDelDia, useEstado } from '../lib/store';
import { f, useT } from '../i18n';
import { Encabezado } from '../components/Encabezado';
import { Escalonado, Icon } from '../components/Icon';
import { Escalera } from '../components/Escalera';
import { Avatar } from '../components/Avatar';

export default function Inicio() {
  const { ir, aviso } = useNav();
  const t = useT();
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
  const frase = t.frases[new Date().getDate() % t.frases.length];
  const r = racha(e);

  return (
    <div className="pantalla con-nav">
      <Encabezado
        id="wi"
        izquierda={
          e.perfil && (
            <button onClick={() => ir('ajustes')} style={{ border: 'none', background: 'none', padding: 0 }} aria-label={t.ajustes.editarAvatar}>
              <Avatar cfg={e.perfil.avatar} size={50} />
            </button>
          )
        }
        titulo={f(t.inicio.hola, { nombre })}
        sub={t.inicio.comoEstas}
        derecha={
          <span className="pastilla" aria-label={f(t.inicio.racha, { n: r })}>
            <Icon name="flame" size={16} fill="var(--terracota)" stroke={0} />
            {r}
          </span>
        }
      />
      <div className="contenido">
        {(sinTest || faltan === 0) && (
          <button className="tarjeta teal fila" style={{ textAlign: 'left', border: 'none' }} onClick={() => ir('test')}>
            <span className="check" style={{ background: 'var(--superficie)', width: 38, height: 38 }}>
              <Icon name="list" size={18} />
            </span>
            <span style={{ flex: 1, color: 'var(--teal-osc)' }}>
              <strong style={{ display: 'block' }}>{sinTest ? t.inicio.testInicial : t.inicio.testRepetir}</strong>
              <span className="peq">{sinTest ? t.inicio.testInicialSub : t.inicio.testRepetirSub}</span>
            </span>
            <Icon name="next" />
          </button>
        )}

        <button className="tarjeta fila" style={{ gap: 14, textAlign: 'left', width: '100%' }} onClick={() => ir('camino')}>
          <Escalera n={esc.n} label={f(t.camino.escalon, { n: esc.n })} />
          <span style={{ flex: 1, minWidth: 0, display: 'block' }}>
            <span className="etiqueta">{t.inicio.tuEscalon}</span>
            <strong style={{ display: 'block', fontFamily: 'var(--display)', fontSize: 17, marginTop: 3 }}>
              {esc.n} · {t.camino.nombres[esc.n - 1]}
            </strong>
            <span className="peq muted" style={{ display: 'block', margin: '4px 0 6px' }}>
              {esc.max ? f(t.inicio.cima, { n: pts }) : f(t.inicio.ptsDe, { a: esc.enEscalon, b: esc.meta })}
            </span>
            <span className="barra" style={{ display: 'block' }}>
              <span style={{ display: 'block', height: '100%', borderRadius: 4, background: 'var(--teal)', width: `${(esc.enEscalon / esc.meta) * 100}%` }} />
            </span>
            <span className="peq fila" style={{ gap: 4, marginTop: 8, color: 'var(--terracota)', fontWeight: 700 }}>
              <Icon name="mapa" size={15} /> {t.inicio.verCamino}
            </span>
          </span>
        </button>

        <section className="tarjeta ocre">
          <p className="etiqueta terracota">
            <Icon name="flag" size={14} stroke={2.5} />
            {t.inicio.retoHoy}
          </p>
          <h2 style={{ fontSize: 17, marginTop: 6 }}>{t.retos.textos[reto.id]}</h2>
          <div className="fila" style={{ gap: 6, marginTop: 8 }}>
            <span className="chip">+{reto.pts} {t.comun.pts}</span>
            <span className="chip suave">{t.retos.pilares[reto.pilar]}</span>
          </div>
          <button
            className={hecho ? 'btn teal' : 'btn'}
            style={{ marginTop: 12 }}
            onClick={() => {
              alternarReto(reto);
              if (!hecho) aviso(f(t.inicio.cumplido, { n: reto.pts }));
            }}
          >
            {hecho ? (
              <>
                <Icon name="check" stroke={3} /> {f(t.inicio.cumplido, { n: reto.pts })}
              </>
            ) : (
              t.inicio.loCumpli
            )}
          </button>
        </section>

        <section className="tarjeta">
          <div className="fila entre">
            <h2 className="titulo-seccion">{t.inicio.logrosHoy}</h2>
            <span className="peq muted" style={{ fontWeight: 600 }}>
              {f(t.inicio.deTres, { n: Math.min(logros.length, 3) })}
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
              {t.inicio.sinLogros}
            </p>
          )}
          <button className="btn fantasma" style={{ justifyContent: 'flex-start', padding: 0, minHeight: 46 }} onClick={() => ir('diario')}>
            <span className="check" style={{ background: 'none', border: '2px dashed var(--punteado)', color: 'var(--terracota)' }}>
              <Icon name="plus" size={14} stroke={3} />
            </span>
            {logros.length ? t.inicio.anotarOtro : t.inicio.anotar}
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
