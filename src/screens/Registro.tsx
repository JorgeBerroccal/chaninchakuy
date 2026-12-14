import { useState } from 'react';
import { useNav } from '../lib/nav';
import { registrar } from '../lib/store';
import { Encabezado } from '../components/Encabezado';
import { Icon } from '../components/Icon';

const SEXOS = ['Mujer', 'Hombre', 'Prefiero no decir'];
const CICLOS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];

export default function Registro() {
  const { ir } = useNav();
  const [nombre, setNombre] = useState('');
  const [edad, setEdad] = useState('');
  const [sexo, setSexo] = useState('');
  const [ciclo, setCiclo] = useState('');
  const [acepto, setAcepto] = useState(false);

  const edadNum = Number(edad);
  const edadOk = edad === '' || (edadNum >= 16 && edadNum <= 80);
  const listo = nombre.trim().length >= 2 && acepto && edadOk;

  const crear = () => {
    if (!listo) return;
    registrar({
      nombre: nombre.trim().split(/\s+/)[0],
      edad: edad ? edadNum : undefined,
      sexo: sexo || undefined,
      ciclo: ciclo || undefined,
    });
    ir('test', { reiniciar: true });
  };

  return (
    <div className="pantalla">
      <Encabezado id="wr" volver titulo="Crea tu perfil" sub="Sin correo ni contraseña: solo en tu celular" />
      <div className="contenido" style={{ gap: 16 }}>
        <div className="campo">
          <label htmlFor="nombre">¿Cómo te llamas?</label>
          <input id="nombre" className="input" value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Tu nombre o apodo" maxLength={30} autoComplete="given-name" />
        </div>
        <div className="campo">
          <label htmlFor="edad">Edad (opcional)</label>
          <input id="edad" className="input" inputMode="numeric" value={edad} onChange={(e) => setEdad(e.target.value.replace(/\D/g, '').slice(0, 2))} placeholder="Ej.: 21" />
          {!edadOk && <span className="peq" style={{ color: 'var(--terracota)' }}>Escribe una edad válida.</span>}
        </div>
        <div className="campo">
          <label>Sexo (opcional)</label>
          <div className="segmento">
            {SEXOS.map((s) => (
              <button key={s} type="button" aria-pressed={sexo === s} onClick={() => setSexo(sexo === s ? '' : s)}>
                {s}
              </button>
            ))}
          </div>
        </div>
        <div className="campo">
          <label htmlFor="ciclo">Ciclo (opcional)</label>
          <select id="ciclo" className="input" value={ciclo} onChange={(e) => setCiclo(e.target.value)}>
            <option value="">Elige tu ciclo</option>
            {CICLOS.map((c) => (
              <option key={c} value={c}>
                Ciclo {c}
              </option>
            ))}
          </select>
        </div>
        <label className="tarjeta crema fila" style={{ alignItems: 'flex-start', cursor: 'pointer' }}>
          <input type="checkbox" checked={acepto} onChange={(e) => setAcepto(e.target.checked)} style={{ width: 22, height: 22, marginTop: 2, accentColor: '#A63D24', flexShrink: 0 }} />
          <span className="peq">
            Acepto usar Chaninchakuy. Mis respuestas se guardan solo en este celular y, si participo en el piloto, comparto únicamente datos anónimos con mi código. Puedo dejar de participar cuando quiera.
          </span>
        </label>
        <p className="peq muted fila" style={{ alignItems: 'flex-start' }}>
          <Icon name="info" size={18} />
          Chaninchakuy no diagnostica ni reemplaza a un psicólogo.
        </p>
        <button className="btn" disabled={!listo} onClick={crear}>
          Crear mi perfil
        </button>
      </div>
    </div>
  );
}
