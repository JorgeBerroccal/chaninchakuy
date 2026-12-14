import { useMemo } from 'react';
import { actualizarPerfil, cambiarAjustes, useEstado } from '../lib/store';
import { conRecompensa } from '../lib/recompensas';
import { AVATAR_INICIAL } from '../data/avatar';
import { f, useT } from '../i18n';
import { useNav } from '../lib/nav';
import { Avatar } from './Avatar';
import { Icon } from './Icon';

const COLORES = ['#A63D24', '#E3A23B', '#2F6F7E', '#F6D9CC', '#7FB8A8', '#FBEBC9'];

export function Celebracion({ n }: { n: number }) {
  const t = useT();
  const e = useEstado();
  const { ir } = useNav();
  const avatar = e.perfil?.avatar ?? AVATAR_INICIAL;
  const piezas = useMemo(
    () => Array.from({ length: 42 }, (_, i) => ({ left: Math.random() * 100, delay: Math.random() * 0.8, color: COLORES[i % COLORES.length], rot: Math.random() * 180 })),
    [],
  );
  const cerrar = () => cambiarAjustes({ nivelVisto: n });

  return (
    <div className="velo" style={{ alignItems: 'center', padding: 20 }}>
      <div className="confeti" aria-hidden="true">
        {piezas.map((p, i) => (
          <i key={i} style={{ left: `${p.left}%`, background: p.color, animationDelay: `${p.delay}s`, transform: `rotate(${p.rot}deg)` }} />
        ))}
      </div>
      <div className="hoja celebra" role="dialog" aria-modal="true" aria-labelledby="cel" style={{ borderRadius: 24 }}>
        <div className="brillo" style={{ position: 'relative' }}>
          <Avatar cfg={conRecompensa(avatar, n)} size={128} />
        </div>
        <p className="etiqueta terracota" style={{ justifyContent: 'center' }}>
          {f(t.camino.escalon, { n })} · {t.camino.nombres[n - 1]}
        </p>
        <h2 id="cel" style={{ fontSize: 24 }}>
          {f(t.camino.subiste, { n })}
        </h2>
        <p className="muted">{f(t.camino.desbloqueaste, { item: t.camino.recompensas[n - 1] })}</p>
        <button
          className="btn"
          onClick={() => {
            actualizarPerfil({ avatar: conRecompensa(avatar, n) });
            cerrar();
          }}
        >
          <Icon name="gift" size={18} /> {t.camino.usarloYa}
        </button>
        <button
          className="btn claro"
          onClick={() => {
            cerrar();
            ir('camino');
          }}
        >
          <Icon name="mapa" size={18} /> {t.inicio.verCamino}
        </button>
      </div>
    </div>
  );
}
