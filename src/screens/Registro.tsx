import { useState } from 'react';
import { useNav } from '../lib/nav';
import { registrar } from '../lib/store';
import { avatarAlAzar } from '../data/avatar';
import { useT } from '../i18n';
import { Encabezado } from '../components/Encabezado';
import { Icon } from '../components/Icon';
import { Avatar } from '../components/Avatar';
import { EditorAvatar } from '../components/EditorAvatar';
import { Hoja } from '../components/Hoja';

export default function Registro() {
  const { ir } = useNav();
  const t = useT();
  const [nombre, setNombre] = useState('');
  const [edad, setEdad] = useState('');
  const [sexo, setSexo] = useState<number | null>(null);
  const [acepto, setAcepto] = useState(false);
  const [avatar, setAvatar] = useState(avatarAlAzar);
  const [editando, setEditando] = useState(false);

  const edadNum = Number(edad);
  const edadOk = edad === '' || (edadNum >= 12 && edadNum <= 99);
  const listo = nombre.trim().length >= 2 && acepto && edadOk;
  const SEXOS_ID = ['mujer', 'hombre', 'nd'];

  const crear = () => {
    if (!listo) return;
    registrar({
      nombre: nombre.trim().split(/\s+/)[0],
      edad: edad ? edadNum : undefined,
      sexo: sexo !== null ? SEXOS_ID[sexo] : undefined,
      avatar,
    });
    ir('test', { reiniciar: true });
  };

  return (
    <div className="pantalla">
      <Encabezado id="wr" volver titulo={t.registro.titulo} sub={t.registro.sub} />
      <div className="contenido" style={{ gap: 16 }}>
        <section className="tarjeta fila" style={{ gap: 14 }}>
          <Avatar cfg={avatar} size={76} titulo={t.registro.avatar} />
          <div style={{ flex: 1 }}>
            <p style={{ fontWeight: 700 }}>{t.registro.avatar}</p>
            <button className="btn claro" style={{ minHeight: 42, marginTop: 8 }} onClick={() => setEditando(true)}>
              <Icon name="edit" size={16} /> {t.registro.cambiarAvatar}
            </button>
          </div>
        </section>
        <div className="campo">
          <label htmlFor="nombre">{t.registro.nombre}</label>
          <input id="nombre" className="input" value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder={t.registro.nombrePh} maxLength={30} autoComplete="given-name" />
        </div>
        <div className="campo">
          <label htmlFor="edad">{t.registro.edad}</label>
          <input id="edad" className="input" inputMode="numeric" value={edad} onChange={(e) => setEdad(e.target.value.replace(/\D/g, '').slice(0, 2))} placeholder={t.registro.edadPh} />
          {!edadOk && <span className="peq" style={{ color: 'var(--terracota)' }}>{t.registro.edadMal}</span>}
        </div>
        <div className="campo">
          <label>{t.registro.sexo}</label>
          <div className="segmento">
            {t.registro.sexos.map((s, i) => (
              <button key={s} type="button" aria-pressed={sexo === i} onClick={() => setSexo(sexo === i ? null : i)}>
                {s}
              </button>
            ))}
          </div>
        </div>
        <label className="tarjeta crema fila" style={{ alignItems: 'flex-start', cursor: 'pointer' }}>
          <input type="checkbox" checked={acepto} onChange={(e) => setAcepto(e.target.checked)} style={{ width: 22, height: 22, marginTop: 2, accentColor: 'var(--terracota)', flexShrink: 0 }} />
          <span className="peq">{t.registro.acepto}</span>
        </label>
        <p className="peq muted fila" style={{ alignItems: 'flex-start' }}>
          <Icon name="info" size={18} />
          {t.comun.noDiagnostico}
        </p>
        <button className="btn" disabled={!listo} onClick={crear}>
          {t.registro.crear}
        </button>
      </div>
      {editando && (
        <Hoja id="ha" titulo={t.avatar.titulo} onCerrar={() => setEditando(false)}>
          <EditorAvatar valor={avatar} onCambio={setAvatar} escalon={1} />
          <button className="btn" onClick={() => setEditando(false)}>
            {t.avatar.listo}
          </button>
        </Hoja>
      )}
    </div>
  );
}
