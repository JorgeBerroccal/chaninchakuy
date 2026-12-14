import { useState } from 'react';
import { useNav } from '../lib/nav';
import { actualizarPerfil, borrarTodo, diasDeUso, useEstado } from '../lib/store';
import { exportar } from '../lib/exportar';
import { Encabezado } from '../components/Encabezado';
import { Icon } from '../components/Icon';
import { Ayuda } from '../components/Ayuda';

export default function Ajustes() {
  const { ir, aviso } = useNav();
  const e = useEstado();
  const [nombre, setNombre] = useState(e.perfil?.nombre ?? '');
  const [confirmar, setConfirmar] = useState(false);
  const [ocupado, setOcupado] = useState(false);

  const exportarDatos = async () => {
    setOcupado(true);
    try {
      const msg = await exportar(e);
      aviso(msg);
    } catch (err) {
      const t = String(err);
      if (!/cancel/i.test(t)) aviso('No se pudo exportar. Intenta otra vez.');
    } finally {
      setOcupado(false);
    }
  };

  return (
    <div className="pantalla">
      <Encabezado id="wa" volver titulo="Mis datos y ajustes" sub="Todo se guarda solo en este celular" />
      <div className="contenido">
        <section className="tarjeta" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div className="campo">
            <label htmlFor="n">Mi nombre</label>
            <div className="fila">
              <input id="n" className="input" value={nombre} maxLength={30} onChange={(ev) => setNombre(ev.target.value)} />
              <button
                className="btn teal"
                style={{ width: 'auto', minHeight: 48 }}
                disabled={nombre.trim().length < 2 || nombre.trim() === e.perfil?.nombre}
                onClick={() => {
                  actualizarPerfil({ nombre: nombre.trim() });
                  aviso('Nombre actualizado');
                }}
              >
                Guardar
              </button>
            </div>
          </div>
          <div className="fila entre peq">
            <span className="muted">Mi código anónimo</span>
            <strong style={{ fontFamily: 'var(--display)', letterSpacing: '0.06em' }}>{e.perfil?.codigo}</strong>
          </div>
          <div className="fila entre peq">
            <span className="muted">Días de uso</span>
            <strong>{diasDeUso(e)}</strong>
          </div>
          <div className="fila entre peq">
            <span className="muted">Tests realizados</span>
            <strong>{e.mediciones.length}</strong>
          </div>
        </section>

        <section className="tarjeta teal">
          <h2 className="titulo-seccion" style={{ color: 'var(--teal-osc)' }}>Exportar mis datos</h2>
          <p className="peq" style={{ color: 'var(--teal-osc)', margin: '4px 0 10px' }}>
            Genera 2 archivos CSV anónimos (mediciones y registro de uso) para el análisis del estudio. No incluyen tu nombre ni tus textos.
          </p>
          <button className="btn teal" disabled={ocupado} onClick={exportarDatos}>
            <Icon name="download" size={18} /> {ocupado ? 'Preparando…' : 'Exportar CSV'}
          </button>
        </section>

        <section className="tarjeta">
          <h2 className="titulo-seccion">Sobre Chaninchakuy</h2>
          <p className="peq muted" style={{ marginTop: 4 }}>
            «Chaninchakuy» significa «valórate» en quechua. App del proyecto de tesis de Jorge Luis Berrocal Yucra (Ingeniería de Sistemas, UNSCH). No diagnostica ni reemplaza la atención
            psicológica profesional.
          </p>
          <p className="peq muted" style={{ marginTop: 6 }}>Versión {__APP_VERSION__}</p>
        </section>

        <Ayuda />

        <button className="btn fantasma" style={{ color: 'var(--tinta-2)' }} onClick={() => setConfirmar(true)}>
          <Icon name="trash" size={18} /> Borrar todos mis datos
        </button>
      </div>

      {confirmar && (
        <div className="velo" onClick={() => setConfirmar(false)}>
          <div className="hoja" role="dialog" aria-modal="true" aria-labelledby="tb" onClick={(ev) => ev.stopPropagation()}>
            <h2 id="tb" style={{ fontSize: 19 }}>¿Borrar todo?</h2>
            <p className="muted">Se eliminarán tu perfil, tests, diario y retos de este celular. No se puede deshacer. Si participas en el piloto, exporta tus datos antes.</p>
            <button
              className="btn"
              onClick={() => {
                borrarTodo();
                setConfirmar(false);
                ir('bienvenida', { reiniciar: true });
              }}
            >
              Sí, borrar todo
            </button>
            <button className="btn claro" onClick={() => setConfirmar(false)}>
              Cancelar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
