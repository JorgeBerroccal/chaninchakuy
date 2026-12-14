import { useEffect, useRef, useState } from 'react';
import { useNav } from '../lib/nav';
import { agregarLogro, registrarCharla, useEstado } from '../lib/store';
import { CIERRE_TEXTOS, responder, saludo, saludoNuevo, type Paso, type Respuesta } from '../lib/yachay';
import { Encabezado } from '../components/Encabezado';
import { Icon } from '../components/Icon';

interface Msg {
  de: 'yachay' | 'yo';
  texto: string;
  crisis?: boolean;
}

// La conversación se conserva mientras la app esté abierta
let memoriaChat: { msgs: Msg[]; paso: Paso; opciones: string[]; logro?: string } | null = null;

export default function Yachay() {
  const { aviso } = useNav();
  const e = useEstado();
  const nombre = e.perfil?.nombre ?? '';
  const inicio = saludo(nombre);
  const [msgs, setMsgs] = useState<Msg[]>(memoriaChat?.msgs ?? inicio.textos.map((t) => ({ de: 'yachay', texto: t })));
  const [paso, setPaso] = useState<Paso>(memoriaChat?.paso ?? inicio.siguiente);
  const [opciones, setOpciones] = useState<string[]>(memoriaChat?.opciones ?? inicio.opciones ?? []);
  const [logro, setLogro] = useState<string | undefined>(memoriaChat?.logro);
  const [texto, setTexto] = useState('');
  const [escribiendo, setEscribiendo] = useState(false);
  const memoria = useRef<{ frase?: string }>({});
  const fin = useRef<HTMLDivElement>(null);
  const contada = useRef(false);

  useEffect(() => {
    memoriaChat = { msgs, paso, opciones, logro };
  }, [msgs, paso, opciones, logro]);

  useEffect(() => {
    fin.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [msgs, escribiendo, opciones, logro]);

  const decir = (r: Respuesta) => {
    setEscribiendo(true);
    setOpciones([]);
    r.textos.forEach((t, i) => {
      window.setTimeout(() => {
        setMsgs((m) => [...m, { de: 'yachay', texto: t, crisis: r.crisis }]);
        if (i === r.textos.length - 1) {
          setEscribiendo(false);
          setOpciones(r.opciones ?? []);
          setLogro(r.ofrecerLogro);
        }
      }, 650 * (i + 1));
    });
    setPaso(r.siguiente);
  };

  const enviar = (t: string) => {
    const limpio = t.trim();
    if (!limpio || escribiendo) return;
    setMsgs((m) => [...m, { de: 'yo', texto: limpio }]);
    setTexto('');
    setLogro(undefined);
    if (!contada.current) {
      contada.current = true;
      registrarCharla();
    }
    if (paso === 'saludo' && /^por hoy est[aá] bien$/i.test(limpio)) {
      decir({ textos: ['Perfecto. Aquí estaré cuando me necesites. ¡Cuídate!'], siguiente: 'saludo', opciones: [] });
      return;
    }
    if (paso === 'saludo' && /^s[ií], otra cosa$/i.test(limpio)) {
      decir({ textos: ['Cuéntame, te escucho.'], siguiente: 'saludo' });
      return;
    }
    if (/^quiero seguir conversando$/i.test(limpio)) {
      decir({ textos: ['Claro. ¿Cómo te sientes ahora?'], siguiente: 'saludo', opciones: ['Un poco mejor', 'Igual', 'Mal'] });
      return;
    }
    decir(responder(paso, limpio, memoria.current));
  };

  const anotar = (si: boolean) => {
    if (si && logro) {
      agregarLogro(logro, 'yachay');
      setMsgs((m) => [...m, { de: 'yo', texto: 'Sí, anótalo' }]);
      setLogro(undefined);
      decir({ textos: CIERRE_TEXTOS, siguiente: 'saludo', opciones: ['Sí, otra cosa', 'Por hoy está bien'] });
      aviso('Anotado en tu diario +5 pts');
    } else {
      setMsgs((m) => [...m, { de: 'yo', texto: 'No, gracias' }]);
      setLogro(undefined);
      decir(saludoNuevo());
    }
  };

  const reiniciar = () => {
    const s = saludo(nombre);
    memoriaChat = null;
    contada.current = false;
    setMsgs(s.textos.map((t) => ({ de: 'yachay', texto: t })));
    setPaso(s.siguiente);
    setOpciones(s.opciones ?? []);
    setLogro(undefined);
  };

  return (
    <div className="pantalla con-nav" style={{ paddingBottom: 'calc(var(--nav-h) + 80px + env(safe-area-inset-bottom))' }}>
      <Encabezado
        id="wy"
        izquierda={
          <span className="avatar" style={{ background: 'var(--teal)', color: '#fff' }} aria-hidden="true">
            <Icon name="bot" size={22} />
          </span>
        }
        titulo="Yachay"
        sub="Tu compañero para pensar distinto"
        derecha={
          <button className="icono-btn" aria-label="Nueva conversación" onClick={reiniciar}>
            <Icon name="edit" size={18} />
          </button>
        }
      />
      <div className="contenido">
        <p className="aviso peq">
          Yachay no reemplaza a un psicólogo. Si te sientes muy mal, busca apoyo en Bienestar Universitario o llama a la{' '}
          <a href="tel:113" style={{ fontWeight: 700, color: 'var(--terracota-osc)' }}>
            Línea 113, opción 5
          </a>
          .
        </p>
        <div className="chat" aria-live="polite">
          {msgs.map((m, i) => (
            <div key={i} className={`burbuja ${m.de}${m.crisis ? ' crisis' : ''}`}>
              {m.texto}
            </div>
          ))}
          {escribiendo && (
            <div className="burbuja yachay escribiendo" aria-label="Yachay está escribiendo">
              <span />
              <span />
              <span />
            </div>
          )}
          {logro && !escribiendo && (
            <div className="tarjeta ocre" style={{ alignSelf: 'stretch', padding: 12 }}>
              <p className="peq muted">Logro para tu diario</p>
              <p style={{ fontWeight: 700, margin: '2px 0 10px' }}>{logro}</p>
              <div className="fila">
                <button className="btn" style={{ minHeight: 44 }} onClick={() => anotar(true)}>
                  <Icon name="book" size={18} /> Anotar en mi diario
                </button>
                <button className="btn claro" style={{ minHeight: 44, width: 'auto' }} onClick={() => anotar(false)}>
                  No
                </button>
              </div>
            </div>
          )}
          {opciones.length > 0 && !escribiendo && (
            <div className="rapidas">
              {opciones.map((o) => (
                <button key={o} onClick={() => enviar(o)}>
                  {o}
                </button>
              ))}
            </div>
          )}
          <div ref={fin} />
        </div>
      </div>
      <form
        className="entrada-chat"
        onSubmit={(ev) => {
          ev.preventDefault();
          enviar(texto);
        }}
      >
        <input className="input" value={texto} onChange={(ev) => setTexto(ev.target.value)} placeholder="Escribe aquí…" aria-label="Mensaje para Yachay" maxLength={300} />
        <button className="enviar" type="submit" disabled={!texto.trim() || escribiendo} aria-label="Enviar">
          <Icon name="send" size={20} />
        </button>
      </form>
    </div>
  );
}
