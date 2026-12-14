import { useEffect, useRef, useState } from 'react';
import { useNav } from '../lib/nav';
import { actualizarPerfil, escalon, ptsParaEscalon, puntos, useEstado } from '../lib/store';
import { TOTAL_ESCALONES } from '../data/retos';
import { AVATAR_INICIAL } from '../data/avatar';
import { conRecompensa } from '../lib/recompensas';
import { f, useT } from '../i18n';
import { Encabezado } from '../components/Encabezado';
import { Icon } from '../components/Icon';
import { Avatar } from '../components/Avatar';
import { Hoja } from '../components/Hoja';

export default function Camino() {
  const { aviso } = useNav();
  const t = useT();
  const e = useEstado();
  const pts = puntos(e);
  const esc = escalon(pts);
  const avatar = e.perfil?.avatar ?? AVATAR_INICIAL;
  const [abierto, setAbierto] = useState<number | null>(null);
  const actualRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    actualRef.current?.scrollIntoView({ block: 'center' });
  }, []);
  const niveles = Array.from({ length: TOTAL_ESCALONES }, (_, i) => TOTAL_ESCALONES - i); // 7..1
  const FILA = 118;
  const alto = niveles.length * FILA;
  const xDe = (n: number) => (n % 2 === 1 ? 20 : 80); // % del ancho

  const estado = (n: number) => (n < esc.n ? 'hecho' : n === esc.n ? 'actual' : 'bloq');

  return (
    <div className="pantalla">
      <Encabezado id="wc" volver titulo={t.camino.titulo} sub={t.camino.sub} derecha={<span className="pastilla">{pts} {t.comun.pts}</span>} />
      <div className="contenido">
        <p className="peq muted fila" style={{ gap: 6 }}>
          <Icon name="info" size={16} /> {t.camino.comoSubir}
        </p>
        <div className="mapa" style={{ height: alto }}>
          <svg aria-hidden="true" width="100%" height={alto} viewBox={`0 0 100 ${alto}`} preserveAspectRatio="none" style={{ position: 'absolute', inset: 0 }}>
            {niveles.slice(0, -1).map((n, i) => {
              const y1 = i * FILA + 59;
              const y2 = (i + 1) * FILA + 59;
              return (
                <path
                  key={n}
                  d={`M${xDe(n)} ${y1} C${xDe(n)} ${y1 + 60}, ${xDe(n - 1)} ${y2 - 60}, ${xDe(n - 1)} ${y2}`}
                  fill="none"
                  stroke={n <= esc.n ? 'var(--terracota)' : 'var(--arena-2)'}
                  strokeWidth="5"
                  strokeDasharray={n <= esc.n ? undefined : '2 10'}
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              );
            })}
          </svg>
          {niveles.map((n, i) => {
            const st = estado(n);
            const izquierda = n % 2 === 1;
            return (
              <div
                key={n}
                className="nodo-fila"
                style={{ position: 'absolute', top: i * FILA, left: 0, right: 0, height: FILA, flexDirection: izquierda ? 'row' : 'row-reverse', padding: '0 calc(20% - 42px)' }}
              >
                <button
                  ref={st === 'actual' ? actualRef : undefined}
                  className={`nodo ${st}`}
                  onClick={() => setAbierto(n)}
                  aria-label={`${f(t.camino.escalon, { n })}: ${t.camino.nombres[n - 1]} · ${st === 'bloq' ? t.camino.bloqueado : st === 'hecho' ? t.camino.completado : t.camino.actual}`}
                >
                  {st === 'actual' ? <Avatar cfg={avatar} size={58} /> : st === 'bloq' ? <Icon name="lock" size={24} /> : n}
                  {st === 'hecho' && (
                    <span className="estrella-badge" aria-hidden="true">
                      <Icon name="check" size={15} stroke={3} />
                    </span>
                  )}
                </button>
                <div className="nodo-info" style={{ textAlign: izquierda ? 'left' : 'right', flex: 1, opacity: st === 'bloq' ? 0.7 : 1 }}>
                  <span className="peq muted" style={{ fontWeight: 700 }}>
                    {f(t.camino.escalon, { n })}
                  </span>
                  <strong>{t.camino.nombres[n - 1]}</strong>
                  <span className="peq" style={{ color: st === 'actual' ? 'var(--terracota)' : 'var(--tinta-2)', fontWeight: st === 'actual' ? 700 : 500 }}>
                    {st === 'bloq' ? f(t.camino.necesitas, { n: ptsParaEscalon(n) }) : st === 'actual' ? t.camino.actual : t.camino.completado}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {abierto !== null && (
        <Hoja id="hn" titulo={`${f(t.camino.escalon, { n: abierto })} · ${t.camino.nombres[abierto - 1]}`} onCerrar={() => setAbierto(null)}>
          <p className="muted">{t.camino.descripciones[abierto - 1]}</p>
          <div className="tarjeta ocre fila" style={{ gap: 14 }}>
            <div style={{ position: 'relative' }}>
              <Avatar cfg={conRecompensa(avatar, abierto)} size={72} />
              {abierto > esc.n && (
                <span className="estrella-badge" style={{ background: 'var(--tinta-2)', color: 'var(--bg)' }}>
                  <Icon name="lock" size={13} />
                </span>
              )}
            </div>
            <div style={{ flex: 1 }}>
              <p className="etiqueta terracota">
                <Icon name="gift" size={14} /> {t.camino.recompensa}
              </p>
              <strong style={{ fontFamily: 'var(--display)', fontSize: 16 }}>{t.camino.recompensas[abierto - 1]}</strong>
              <p className="peq muted" style={{ marginTop: 2 }}>
                {abierto > esc.n ? f(t.camino.faltan, { n: ptsParaEscalon(abierto) - pts }) : abierto === esc.n ? t.camino.actual : t.camino.completado}
              </p>
            </div>
          </div>
          {abierto > esc.n ? (
            <div>
              <div className="barra">
                <div style={{ width: `${Math.min(100, (pts / ptsParaEscalon(abierto)) * 100)}%` }} />
              </div>
              <p className="peq muted" style={{ marginTop: 6 }}>
                {pts} / {ptsParaEscalon(abierto)} {t.comun.pts}
              </p>
            </div>
          ) : (
            abierto > 1 &&
            e.perfil && (
              <button
                className="btn"
                onClick={() => {
                  actualizarPerfil({ avatar: conRecompensa(avatar, abierto) });
                  aviso(f(t.camino.desbloqueaste, { item: t.camino.recompensas[abierto - 1] }));
                  setAbierto(null);
                }}
              >
                <Icon name="gift" size={18} /> {t.camino.usarloYa}
              </button>
            )
          )}
          <button className="btn claro" onClick={() => setAbierto(null)}>
            {t.comun.cerrar}
          </button>
        </Hoja>
      )}
    </div>
  );
}
