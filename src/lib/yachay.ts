// Yachay («saber»): asistente guiado, sin internet, en el idioma de la app.
// Ayuda a reformular pensamientos autocríticos con la técnica del «buen amigo»
// y a rescatar lo que sí salió bien. No es terapia ni diagnóstico.
import type { Dic } from '../i18n';
import { f } from '../i18n';

export type Paso = 'saludo' | 'bien_que' | 'mal_que' | 'pensamiento' | 'amigo' | 'rescate' | 'anotar';

export interface Respuesta {
  textos: string[];
  siguiente: Paso;
  opciones?: string[];
  ofrecerLogro?: string;
  crisis?: boolean;
}

function norm(t: string) {
  return t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’`]/g, "'");
}

function contiene(t: string, lista: string[]) {
  const n = norm(t);
  return lista.some((p) => n.includes(norm(p)));
}

function azar<T>(xs: T[]): T {
  return xs[Math.floor(Math.random() * xs.length)];
}

export function esCrisis(b: Dic['bot'], texto: string) {
  return contiene(texto, b.claves.crisis);
}

export function saludo(b: Dic['bot'], nombre: string): Respuesta {
  return { textos: [f(b.saludo, { saludo: b.saludoPalabra, nombre })], siguiente: 'saludo', opciones: b.opcionesSaludo };
}

export function crisis(b: Dic['bot']): Respuesta {
  return { crisis: true, textos: b.crisis, siguiente: 'saludo', opciones: [b.seguirConversando] };
}

export function despedida(b: Dic['bot']): Respuesta {
  return { textos: [b.despedida], siguiente: 'saludo', opciones: [] };
}

export function saludoNuevo(b: Dic['bot']): Respuesta {
  return { textos: [azar(b.aquiEstoy), b.algoMas], siguiente: 'saludo', opciones: b.opcionesMas };
}

export function cierre(b: Dic['bot']): Respuesta {
  return { textos: b.cierre, siguiente: 'saludo', opciones: b.opcionesMas };
}

/** Respuestas fijas a botones especiales; devuelve null si no aplica. */
export function especial(b: Dic['bot'], paso: Paso, texto: string): Respuesta | null {
  const t = texto.trim();
  if (paso === 'saludo' && t === b.porHoy) return despedida(b);
  if (paso === 'saludo' && t === b.otraCosa) return { textos: [b.cuentame], siguiente: 'saludo' };
  if (t === b.seguirConversando) return { textos: [b.comoAhora], siguiente: 'saludo', opciones: b.opcionesAhora };
  return null;
}

export function responder(b: Dic['bot'], paso: Paso, texto: string): Respuesta {
  if (esCrisis(b, texto)) return crisis(b);
  const k = b.claves;

  switch (paso) {
    case 'saludo': {
      if (contiene(texto, k.autocritica)) return amigo(b, texto);
      const neg = contiene(texto, k.negativo);
      const pos = !neg && contiene(texto, k.positivo);
      if (pos) return { textos: [azar(b.alegria), b.queHiciste], siguiente: 'bien_que' };
      return { textos: [azar(b.escucho), b.quePaso], siguiente: 'mal_que' };
    }
    case 'bien_que':
      return logro(b, texto);
    case 'mal_que':
      if (contiene(texto, k.autocritica)) return amigo(b, texto);
      return { textos: [b.pesa, b.quePensaste], siguiente: 'pensamiento', opciones: b.opcionesPensaste };
    case 'pensamiento':
      if (contiene(texto, k.autocritica) || contiene(texto, k.dudas)) return amigo(b, texto);
      return rescate(b, [b.sinDureza]);
    case 'amigo':
      return rescate(b, [azar(b.validar)]);
    case 'rescate':
      return logro(b, texto);
    default:
      return saludoNuevo(b);
  }
}

function amigo(b: Dic['bot'], texto: string): Respuesta {
  const t = texto.trim().replace(/[.!?¡¿…。！？\s]+$/, '');
  const cita = t.length > 70 ? t.slice(0, 67) + '…' : t;
  return { textos: [f(b.dureza, { cita }), b.amigo], siguiente: 'amigo', opciones: b.opcionesAmigo };
}

function rescate(b: Dic['bot'], previo: string[]): Respuesta {
  return { textos: [...previo, b.rescate], siguiente: 'rescate', opciones: b.opcionesRescate };
}

function logro(b: Dic['bot'], texto: string): Respuesta {
  const t = texto.trim().replace(/[.。]$/, '');
  return { textos: [b.esLogro], siguiente: 'anotar', ofrecerLogro: t.charAt(0).toUpperCase() + t.slice(1) };
}
