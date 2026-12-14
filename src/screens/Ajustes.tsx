import { useState } from 'react';
import { useNav } from '../lib/nav';
import { actualizarPerfil, borrarTodo, cambiarAjustes, diasDeUso, escalon, puntos, useEstado, type Tema } from '../lib/store';
import { exportar } from '../lib/exportar';
import { AVATAR_INICIAL } from '../data/avatar';
import { f, useT } from '../i18n';
import { Encabezado } from '../components/Encabezado';
import { Icon } from '../components/Icon';
import { Ayuda } from '../components/Ayuda';
import { Avatar } from '../components/Avatar';
import { EditorAvatar } from '../components/EditorAvatar';
import { Hoja } from '../components/Hoja';
import { SelectorIdioma } from '../components/SelectorIdioma';

const TEMAS: { id: Tema; icon: string }[] = [
  { id: 'sistema', icon: 'phone' },
  { id: 'claro', icon: 'sol' },
  { id: 'oscuro', icon: 'luna' },
];

export default function Ajustes() {
  const { ir, aviso } = useNav();
  const t = useT();
  const e = useEstado();
  const [nombre, setNombre] = useState(e.perfil?.nombre ?? '');
  const [confirmar, setConfirmar] = useState(false);
  const [editando, setEditando] = useState(false);
  const [borrador, setBorrador] = useState(e.perfil?.avatar ?? AVATAR_INICIAL);
  const [ocupado, setOcupado] = useState(false);
  const esc = escalon(puntos(e)).n;

  const exportarDatos = async () => {
    setOcupado(true);
    try {
      const nativo = await exportar(e);
      aviso(nativo ? t.ajustes.exportOk : t.ajustes.exportWeb);
    } catch (err) {
      if (!/cancel/i.test(String(err))) aviso(t.ajustes.exportError);
    } finally {
      setOcupado(false);
    }
  };

  return (
    <div className="pantalla">
      <Encabezado id="wa" volver titulo={t.ajustes.titulo} sub={t.ajustes.sub} />
      <div className="contenido">
        <section className="tarjeta" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h2 className="titulo-seccion">{t.ajustes.perfil}</h2>
          <div className="fila" style={{ gap: 14 }}>
            {e.perfil && <Avatar cfg={e.perfil.avatar} size={72} />}
            <button
              className="btn claro"
              style={{ minHeight: 44 }}
              onClick={() => {
                setBorrador(e.perfil?.avatar ?? AVATAR_INICIAL);
                setEditando(true);
              }}
            >
              <Icon name="edit" size={16} /> {t.ajustes.editarAvatar}
            </button>
          </div>
          <div className="campo">
            <label htmlFor="n">{t.ajustes.nombre}</label>
            <div className="fila">
              <input id="n" className="input" value={nombre} maxLength={30} onChange={(ev) => setNombre(ev.target.value)} />
              <button
                className="btn teal"
                style={{ width: 'auto', minHeight: 48 }}
                disabled={nombre.trim().length < 2 || nombre.trim() === e.perfil?.nombre}
                onClick={() => {
                  actualizarPerfil({ nombre: nombre.trim() });
                  aviso(t.ajustes.actualizado);
                }}
              >
                {t.comun.guardar}
              </button>
            </div>
          </div>
          <div className="fila entre peq">
            <span className="muted">{t.ajustes.codigo}</span>
            <strong style={{ fontFamily: 'var(--display)', letterSpacing: '0.06em' }}>{e.perfil?.codigo}</strong>
          </div>
          <div className="fila entre peq">
            <span className="muted">{t.ajustes.diasUso}</span>
            <strong>{diasDeUso(e)}</strong>
          </div>
          <div className="fila entre peq">
            <span className="muted">{t.ajustes.tests}</span>
            <strong>{e.mediciones.length}</strong>
          </div>
        </section>

        <section className="tarjeta" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <h2 className="titulo-seccion">{t.ajustes.apariencia}</h2>
          <div className="campo">
            <label>{t.ajustes.tema}</label>
            <div className="segmento" role="radiogroup">
              {TEMAS.map((x) => (
                <button key={x.id} role="radio" aria-checked={e.ajustes.tema === x.id} aria-pressed={e.ajustes.tema === x.id} onClick={() => cambiarAjustes({ tema: x.id })} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Icon name={x.icon} size={16} /> {t.ajustes.temas[x.id]}
                </button>
              ))}
            </div>
          </div>
          <div className="campo">
            <label className="fila" style={{ gap: 6 }}>
              <Icon name="globo" size={16} /> {t.ajustes.idioma}
            </label>
            <SelectorIdioma />
          </div>
          <label className="fila entre" style={{ cursor: 'pointer' }}>
            <span>
              <strong style={{ display: 'block' }}>{t.ajustes.voz}</strong>
              <span className="peq muted">{t.ajustes.vozSub}</span>
            </span>
            <input
              type="checkbox"
              checked={e.ajustes.leerVoz}
              onChange={(ev) => cambiarAjustes({ leerVoz: ev.target.checked })}
              style={{ width: 24, height: 24, accentColor: 'var(--teal)', flexShrink: 0 }}
            />
          </label>
        </section>

        <section className="tarjeta teal">
          <h2 className="titulo-seccion" style={{ color: 'var(--teal-osc)' }}>
            {t.ajustes.exportar}
          </h2>
          <p className="peq" style={{ color: 'var(--teal-osc)', margin: '4px 0 10px' }}>
            {t.ajustes.exportarSub}
          </p>
          <button className="btn teal" disabled={ocupado} onClick={exportarDatos}>
            <Icon name="download" size={18} /> {ocupado ? t.ajustes.preparando : t.ajustes.exportarBtn}
          </button>
        </section>

        <section className="tarjeta">
          <h2 className="titulo-seccion">{t.ajustes.sobre}</h2>
          <p className="peq muted" style={{ marginTop: 4 }}>
            {t.ajustes.sobreTxt}
          </p>
          <p className="peq muted" style={{ marginTop: 6 }}>
            {f(t.ajustes.version, { v: __APP_VERSION__ })}
          </p>
        </section>

        <Ayuda />

        <button className="btn fantasma" style={{ color: 'var(--tinta-2)' }} onClick={() => setConfirmar(true)}>
          <Icon name="trash" size={18} /> {t.ajustes.borrar}
        </button>
      </div>

      {editando && (
        <Hoja id="hav" titulo={t.avatar.titulo} onCerrar={() => setEditando(false)}>
          <EditorAvatar valor={borrador} onCambio={setBorrador} escalon={esc} />
          <button
            className="btn"
            onClick={() => {
              actualizarPerfil({ avatar: borrador });
              setEditando(false);
            }}
          >
            {t.comun.guardar}
          </button>
        </Hoja>
      )}

      {confirmar && (
        <Hoja id="tb" titulo={t.ajustes.borrarTitulo} onCerrar={() => setConfirmar(false)}>
          <p className="muted">{t.ajustes.borrarTxt}</p>
          <button
            className="btn"
            onClick={() => {
              borrarTodo();
              setConfirmar(false);
              ir('bienvenida', { reiniciar: true });
            }}
          >
            {t.ajustes.borrarSi}
          </button>
          <button className="btn claro" onClick={() => setConfirmar(false)}>
            {t.comun.cancelar}
          </button>
        </Hoja>
      )}
    </div>
  );
}
