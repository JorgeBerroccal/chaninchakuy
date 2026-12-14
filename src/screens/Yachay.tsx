import { useEffect, useRef, useState } from 'react';
import { useNav } from '../lib/nav';
import { agregarLogro, cambiarAjustes, registrarCharla, useEstado } from '../lib/store';
import { cierre, especial, responder, saludo, saludoNuevo, type Paso, type Respuesta } from '../lib/yachay';
import { callar, dejarDeEscuchar, escuchar, hablar, type ErrorVoz } from '../lib/voz';
import { useT } from '../i18n';
import { Encabezado } from '../components/Encabezado';
import { Icon } from '../components/Icon';

interface Msg {
  de: 'yachay' | 'yo';
  texto: string;
  crisis?: boolean;
}

// La conversación se conserva mientras la app esté abierta
let memoriaChat: { idioma: string; msgs: Msg[]; paso: Paso; opciones: string[]; logro?: string } | null = null;

export default function Yachay() {
  const { aviso } = useNav();
  const t = useT();
  const b = t.bot;
  const e = useEstado();
  const nombre = e.perfil?.nombre ?? '';
  const leerVoz = e.ajustes.leerVoz;
  const previo = memoriaChat?.idioma === t.codigo ? memoriaChat : null;
  const inicio = saludo(b, nombre);
  const [msgs, setMsgs] = useState<Msg[]>(previo?.msgs ?? inicio.textos.map((x) => ({ de: 'yachay', texto: x })));
  const [paso, setPaso] = useState<Paso>(previo?.paso ?? inicio.siguiente);
  const [opciones, setOpciones] = useState<string[]>(previo?.opciones ?? inicio.opciones ?? []);
  const [logro, setLogro] = useState<string | undefined>(previo?.logro);
  const [texto, setTexto] = useState('');
  const [escribiendo, setEscribiendo] = useState(false);
  const [oyendo, setOyendo] = useState(false);
  const fin = useRef<HTMLDivElement>(null);
  const contada = useRef(false);
  const porVoz = useRef(false); // la última respuesta fue por voz → seguir en modo conversación
  const vivo = useRef(true);
  const leerRef = useRef(leerVoz);
  leerRef.current = leerVoz;

  useEffect(() => {
    vivo.current = true;
    if (!previo && leerRef.current) hablar(inicio.textos.join(' '), t.locale);
    return () => {
      vivo.current = false;
      callar();
      dejarDeEscuchar();
    };
  }, []);

  useEffect(() => {
    memoriaChat = { idioma: t.codigo, msgs, paso, opciones, logro };
  }, [msgs, paso, opciones, logro, t.codigo]);

  useEffect(() => {
    fin.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [msgs, escribiendo, opciones, logro, oyendo]);

  const decir = (r: Respuesta) => {
    setEscribiendo(true);
    setOpciones([]);
    setPaso(r.siguiente);
    r.textos.forEach((x, i) => {
      window.setTimeout(async () => {
        if (!vivo.current) return;
        setMsgs((m) => [...m, { de: 'yachay', texto: x, crisis: r.crisis }]);
        if (i === r.textos.length - 1) {
          setEscribiendo(false);
          setOpciones(r.opciones ?? []);
          setLogro(r.ofrecerLogro);
          if (leerRef.current) {
            await hablar(r.textos.join(' '), t.locale);
            // Modo conversación: si respondiste por voz, Yachay vuelve a escucharte
            if (vivo.current && porVoz.current && !r.ofrecerLogro && !r.crisis && r.siguiente !== 'saludo') escucharAhora();
          }
        }
      }, 600 * (i + 1));
    });
  };

  const enviar = (x: string, voz = false) => {
    const limpio = x.trim();
    if (!limpio || escribiendo) return;
    porVoz.current = voz;
    callar();
    setMsgs((m) => [...m, { de: 'yo', texto: limpio }]);
    setTexto('');
    setLogro(undefined);
    if (!contada.current) {
      contada.current = true;
      registrarCharla();
    }
    decir(especial(b, paso, limpio) ?? responder(b, paso, limpio));
  };

  const anotar = (si: boolean) => {
    porVoz.current = false;
    if (si && logro) {
      agregarLogro(logro, 'yachay');
      setMsgs((m) => [...m, { de: 'yo', texto: t.yachay.siAnotalo }]);
      setLogro(undefined);
      decir(cierre(b));
      aviso(t.yachay.anotado);
    } else {
      setMsgs((m) => [...m, { de: 'yo', texto: t.yachay.noGracias }]);
      setLogro(undefined);
      decir(saludoNuevo(b));
    }
  };

  const oyendoRef = useRef(false);
  const escucharAhora = async () => {
    if (oyendoRef.current) {
      dejarDeEscuchar();
      oyendoRef.current = false;
      setOyendo(false);
      return;
    }
    await callar();
    oyendoRef.current = true;
    setOyendo(true);
    try {
      const dicho = await escuchar(t.locale);
      if (!vivo.current || !oyendoRef.current) return;
      oyendoRef.current = false;
      setOyendo(false);
      enviar(dicho, true);
    } catch (err) {
      if (!vivo.current) return;
      const cancelado = !oyendoRef.current;
      oyendoRef.current = false;
      setOyendo(false);
      porVoz.current = false;
      if (cancelado) return;
      const k = err as ErrorVoz;
      aviso(k === 'sin_soporte' ? t.yachay.sinMicro : k === 'sin_permiso' ? t.yachay.permisoMicro : t.yachay.noEntendi);
    }
  };

  const alternarVoz = () => {
    const nuevo = !leerVoz;
    cambiarAjustes({ leerVoz: nuevo });
    if (!nuevo) callar();
    aviso(nuevo ? t.yachay.vozActivada : t.yachay.vozDesactivada);
  };

  const reiniciar = () => {
    callar();
    const s = saludo(b, nombre);
    memoriaChat = null;
    contada.current = false;
    porVoz.current = false;
    setMsgs(s.textos.map((x) => ({ de: 'yachay', texto: x })));
    setPaso(s.siguiente);
    setOpciones(s.opciones ?? []);
    setLogro(undefined);
    if (leerVoz) hablar(s.textos.join(' '), t.locale);
  };

  const [avisoA, avisoB] = t.yachay.aviso.split('{linea}');

  return (
    <div className="pantalla con-nav" style={{ paddingBottom: 'calc(var(--nav-h) + 80px + env(safe-area-inset-bottom))' }}>
      <Encabezado
        id="wy"
        izquierda={
          <span className="avatar" style={{ background: 'var(--teal-btn)', color: 'var(--teal-btn-texto)' }} aria-hidden="true">
            <Icon name="bot" size={22} />
          </span>
        }
        titulo="Yachay"
        sub={t.yachay.sub}
        derecha={
          <div className="fila" style={{ gap: 6 }}>
            <button className="icono-btn" aria-label={t.yachay.leerVoz} aria-pressed={leerVoz} onClick={alternarVoz} style={{ color: leerVoz ? 'var(--teal)' : 'var(--tinta-2)' }}>
              <Icon name={leerVoz ? 'volumen' : 'silencio'} size={19} />
            </button>
            <button className="icono-btn" aria-label={t.yachay.nueva} onClick={reiniciar}>
              <Icon name="edit" size={18} />
            </button>
          </div>
        }
      />
      <div className="contenido">
        <p className="aviso peq">
          {avisoA}
          <a href="tel:113" style={{ fontWeight: 700, color: 'var(--terracota-osc)' }}>
            {t.ayuda.linea}
          </a>
          {avisoB}
        </p>
        <div className="chat" aria-live="polite">
          {msgs.map((m, i) => (
            <div key={i} className={`burbuja ${m.de}${m.crisis ? ' crisis' : ''}`}>
              {m.texto}
            </div>
          ))}
          {escribiendo && (
            <div className="burbuja yachay escribiendo" aria-label={t.yachay.escribiendo}>
              <span />
              <span />
              <span />
            </div>
          )}
          {logro && !escribiendo && (
            <div className="tarjeta ocre" style={{ alignSelf: 'stretch', padding: 12 }}>
              <p className="peq muted">{t.yachay.logroPara}</p>
              <p style={{ fontWeight: 700, margin: '2px 0 10px' }}>{logro}</p>
              <div className="fila">
                <button className="btn" style={{ minHeight: 44 }} onClick={() => anotar(true)}>
                  <Icon name="book" size={18} /> {t.yachay.anotarDiario}
                </button>
                <button className="btn claro" style={{ minHeight: 44, width: 'auto' }} onClick={() => anotar(false)}>
                  {t.yachay.no}
                </button>
              </div>
            </div>
          )}
          {opciones.length > 0 && !escribiendo && !oyendo && (
            <div className="rapidas">
              {opciones.map((o) => (
                <button key={o} onClick={() => enviar(o)}>
                  {o}
                </button>
              ))}
            </div>
          )}
          {oyendo && (
            <div className="escuchando" role="status">
              <span className="barras-voz" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </span>
              {t.yachay.escuchando}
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
        <button type="button" className={`micro${oyendo ? ' activo' : ''}`} aria-label={t.yachay.hablar} aria-pressed={oyendo} onClick={escucharAhora} disabled={escribiendo}>
          <Icon name="mic" size={20} />
        </button>
        <input className="input" value={texto} onChange={(ev) => setTexto(ev.target.value)} placeholder={oyendo ? t.yachay.escuchando : t.yachay.escribe} aria-label={t.yachay.mensaje} maxLength={300} />
        <button className="enviar" type="submit" disabled={!texto.trim() || escribiendo} aria-label={t.yachay.enviar}>
          <Icon name="send" size={20} />
        </button>
      </form>
    </div>
  );
}
