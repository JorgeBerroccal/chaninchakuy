import { ACCESORIOS, DESBLOQUEO, FONDOS, PEINADOS, PELOS, PIELES, accesorioDesbloqueado, avatarAlAzar, type AvatarCfg } from '../data/avatar';
import { f, useT } from '../i18n';
import { Avatar } from './Avatar';
import { Icon } from './Icon';

function Candado() {
  return (
    <span className="candado" aria-hidden="true">
      <Icon name="lock" size={11} stroke={2.6} />
    </span>
  );
}

export function EditorAvatar({ valor, onCambio, escalon }: { valor: AvatarCfg; onCambio: (a: AvatarCfg) => void; escalon: number }) {
  const t = useT();
  const set = (c: Partial<AvatarCfg>) => onCambio({ ...valor, ...c });
  const nomAcc: Record<string, string> = {
    ninguno: t.avatar.ninguno,
    chullo: t.camino.recompensas[1],
    lentes: t.camino.recompensas[2],
    flor: t.camino.recompensas[3],
    corona: t.camino.recompensas[5],
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div className="fila" style={{ justifyContent: 'center', position: 'relative' }}>
        <Avatar cfg={valor} size={120} titulo={t.avatar.titulo} />
        <button
          className="icono-btn"
          style={{ position: 'absolute', right: 0, top: 0, background: 'var(--crema)' }}
          aria-label={t.avatar.azar}
          onClick={() => onCambio({ ...avatarAlAzar(), accesorio: valor.accesorio, marco: valor.marco })}
        >
          <Icon name="dado" size={20} />
        </button>
      </div>

      <div className="campo">
        <label>{t.avatar.piel}</label>
        <div className="opciones-avatar">
          {PIELES.map((c, i) => (
            <button key={c} className="opt-av" aria-pressed={valor.piel === i} aria-label={`${t.avatar.piel} ${i + 1}`} onClick={() => set({ piel: i })}>
              <span className="muestra" style={{ background: c }} />
            </button>
          ))}
        </div>
      </div>

      <div className="campo">
        <label>{t.avatar.peinado}</label>
        <div className="opciones-avatar">
          {PEINADOS.map((p) => (
            <button key={p} className="opt-av" aria-pressed={valor.peinado === p} aria-label={t.avatar.peinados[p]} onClick={() => set({ peinado: p })} style={{ padding: 2 }}>
              <Avatar cfg={{ ...valor, peinado: p, accesorio: 'ninguno', marco: false }} size={44} />
            </button>
          ))}
        </div>
      </div>

      <div className="campo">
        <label>{t.avatar.colorPelo}</label>
        <div className="opciones-avatar">
          {PELOS.map((c, i) => (
            <button key={c} className="opt-av" aria-pressed={valor.pelo === i} aria-label={`${t.avatar.colorPelo} ${i + 1}`} onClick={() => set({ pelo: i })}>
              <span className="muestra" style={{ background: c }} />
            </button>
          ))}
        </div>
      </div>

      <div className="campo">
        <label>{t.avatar.fondo}</label>
        <div className="opciones-avatar">
          {FONDOS.map((c, i) => {
            const dorado = c === 'dorado';
            const bloq = dorado && escalon < DESBLOQUEO.dorado;
            return (
              <button
                key={c}
                className="opt-av"
                aria-pressed={valor.fondo === i}
                disabled={bloq}
                aria-label={dorado ? t.camino.recompensas[4] + (bloq ? ' · ' + f(t.avatar.bloqueadoEn, { n: DESBLOQUEO.dorado }) : '') : `${t.avatar.fondo} ${i + 1}`}
                onClick={() => set({ fondo: i })}
              >
                <span className="muestra" style={{ background: dorado ? 'radial-gradient(circle at 50% 35%, #FFE6A6, #E3A23B 60%, #B8741F)' : c }} />
                {bloq && <Candado />}
              </button>
            );
          })}
        </div>
      </div>

      <div className="campo">
        <label>{t.avatar.accesorio}</label>
        <div className="opciones-avatar">
          {ACCESORIOS.map((a) => {
            const bloq = !accesorioDesbloqueado(a, escalon);
            return (
              <button
                key={a}
                className="opt-av"
                aria-pressed={valor.accesorio === a}
                disabled={bloq}
                aria-label={nomAcc[a] + (bloq ? ' · ' + f(t.avatar.bloqueadoEn, { n: DESBLOQUEO[a as Exclude<typeof a, 'ninguno'>] }) : '')}
                onClick={() => set({ accesorio: a })}
                style={{ padding: a === 'ninguno' ? '0 12px' : 2 }}
              >
                {a === 'ninguno' ? t.avatar.ninguno : <Avatar cfg={{ ...valor, accesorio: a, marco: false }} size={44} />}
                {bloq && <Candado />}
              </button>
            );
          })}
          <button
            className="opt-av"
            aria-pressed={valor.marco}
            disabled={escalon < DESBLOQUEO.marco}
            aria-label={t.camino.recompensas[6] + (escalon < DESBLOQUEO.marco ? ' · ' + f(t.avatar.bloqueadoEn, { n: DESBLOQUEO.marco }) : '')}
            onClick={() => set({ marco: !valor.marco })}
            style={{ padding: 2 }}
          >
            <Avatar cfg={{ ...valor, accesorio: 'ninguno', marco: true }} size={44} />
            {escalon < DESBLOQUEO.marco && <Candado />}
          </button>
        </div>
      </div>
    </div>
  );
}
