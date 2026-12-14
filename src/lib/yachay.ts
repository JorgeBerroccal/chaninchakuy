// Yachay («saber»): asistente guiado, sin internet.
// Ayuda a reformular pensamientos autocríticos con la técnica del «buen amigo»
// y a rescatar lo que sí salió bien. No es terapia ni diagnóstico.

export type Paso =
  | 'saludo'
  | 'bien_que'
  | 'mal_que'
  | 'pensamiento'
  | 'amigo'
  | 'rescate'
  | 'anotar'
  | 'cierre'
  | 'crisis';

export interface Respuesta {
  textos: string[]; // mensajes de Yachay
  siguiente: Paso;
  opciones?: string[]; // respuestas rápidas
  ofrecerLogro?: string; // texto a anotar en el diario
  crisis?: boolean;
}

const CRISIS = [
  'suicid', 'matarme', 'quitarme la vida', 'no quiero vivir', 'quiero morir', 'morirme',
  'hacerme daño', 'cortarme', 'lastimarme', 'acabar con todo', 'no vale la pena vivir', 'desaparecer para siempre',
];

const AUTOCRITICA = [
  'soy un desastre', 'soy una desastre', 'inútil', 'no sirvo', 'tonto', 'tonta', 'idiota', 'fracasad', 'fracaso',
  'nunca puedo', 'nunca hago', 'siempre me sale mal', 'todo me sale mal', 'no valgo', 'soy lo peor', 'soy malo', 'soy mala',
  'nadie me', 'no soy capaz', 'no puedo hacer nada', 'soy un error', 'me odio', 'soy feo', 'soy fea', 'patético', 'patética',
];

const POSITIVO = ['bien', 'genial', 'chévere', 'chevere', 'excelente', 'buen', 'feliz', 'contento', 'contenta', 'tranquil', 'súper', 'super', 'bacán', 'bacan'];
const NEGATIVO = ['mal', 'triste', 'horrible', 'feo', 'cansad', 'estres', 'ansios', 'preocupad', 'frustrad', 'peor', 'regular', 'más o menos', 'mas o menos', 'difícil', 'dificil', 'no tan'];

function norm(t: string) {
  return t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}

function contiene(t: string, lista: string[]) {
  const n = norm(t);
  return lista.find((p) => n.includes(norm(p)));
}

function azar<T>(xs: T[]): T {
  return xs[Math.floor(Math.random() * xs.length)];
}

export function esCrisis(texto: string) {
  return !!contiene(texto, CRISIS);
}

export function saludo(nombre: string): Respuesta {
  return {
    textos: [`Allinllachu, ${nombre}. ¿Cómo te fue hoy?`],
    siguiente: 'saludo',
    opciones: ['Bien', 'Más o menos', 'Mal'],
  };
}

export const MENSAJE_CRISIS: Respuesta = {
  crisis: true,
  textos: [
    'Gracias por contármelo. Lo que sientes es importante y no tienes que cargarlo solo.',
    'Yachay no puede ayudarte con esto como lo haría una persona. Por favor, llama ahora a la Línea 113, opción 5 (gratuita, salud mental), o al 106 (SAMU) si estás en peligro. También puedes acudir a Bienestar Universitario de la UNSCH o hablar con alguien de confianza.',
  ],
  siguiente: 'cierre',
  opciones: ['Quiero seguir conversando'],
};

/** Avanza la conversación guiada a partir del paso actual y lo que escribió el usuario. */
export function responder(paso: Paso, texto: string, memoria: { frase?: string }): Respuesta {
  if (esCrisis(texto)) return MENSAJE_CRISIS;

  switch (paso) {
    case 'saludo': {
      const neg = contiene(texto, NEGATIVO);
      const pos = !neg && contiene(texto, POSITIVO);
      const critica = contiene(texto, AUTOCRITICA);
      if (critica) {
        memoria.frase = texto.trim();
        return amigo(texto);
      }
      if (pos) {
        return {
          textos: [azar(['¡Qué bueno escucharlo!', '¡Me alegra mucho!', '¡Bien ahí!']), '¿Qué hiciste bien hoy, aunque sea algo pequeño?'],
          siguiente: 'bien_que',
        };
      }
      return {
        textos: [azar(['Gracias por contármelo.', 'Te escucho.', 'Está bien no tener un buen día.']), '¿Qué pasó?'],
        siguiente: 'mal_que',
      };
    }
    case 'bien_que':
      return logro(texto);
    case 'mal_que': {
      const critica = contiene(texto, AUTOCRITICA);
      if (critica) {
        memoria.frase = texto.trim();
        return amigo(texto);
      }
      return {
        textos: ['Entiendo que eso pese.', 'Cuando pasó, ¿qué pensaste de ti mismo?'],
        siguiente: 'pensamiento',
        opciones: ['Que no sirvo', 'Que siempre me equivoco', 'Nada malo, solo me frustré'],
      };
    }
    case 'pensamiento': {
      if (contiene(texto, AUTOCRITICA) || contiene(texto, ['siempre', 'nunca', 'equivoco', 'no sirvo'])) {
        memoria.frase = texto.trim();
        return amigo(texto);
      }
      return rescate(['Qué bueno que no te trates con dureza. Eso también es un logro.']);
    }
    case 'amigo':
      return rescate([
        azar([
          'Exacto. Fue un momento difícil, no te define.',
          'Eso es. Le hablarías con cariño a un amigo; tú también mereces ese trato.',
          'Así es. Un mal momento no borra todo lo que eres.',
        ]),
      ]);
    case 'rescate':
      return logro(texto);
    case 'anotar':
    case 'cierre':
    case 'crisis':
    default:
      return saludoNuevo();
  }
}

function amigo(texto: string): Respuesta {
  const t = texto.trim().replace(/[.!?¡¿…\s]+$/, '');
  const cita = t.length > 70 ? t.slice(0, 67) + '…' : t;
  return {
    textos: [
      `Noto que te hablas con dureza: «${cita}».`,
      'Si un amigo te dijera eso de sí mismo, ¿qué le responderías?',
    ],
    siguiente: 'amigo',
    opciones: ['Que fue solo un mal día', 'Que no es para tanto', 'Que vale mucho igual'],
  };
}

function rescate(previo: string[]): Respuesta {
  return {
    textos: [...previo, '¿Qué parte sí salió bien hoy, aunque sea pequeña?'],
    siguiente: 'rescate',
    opciones: ['Lo intenté', 'Pedí ayuda', 'No me rendí'],
  };
}

function logro(texto: string): Respuesta {
  const t = texto.trim().replace(/\.$/, '');
  const limpio = t.charAt(0).toUpperCase() + t.slice(1);
  return {
    textos: ['¡Eso es un logro! ¿Lo anoto en tu diario?'],
    siguiente: 'anotar',
    ofrecerLogro: limpio,
  };
}

export function saludoNuevo(): Respuesta {
  return {
    textos: [azar(['Aquí estoy cuando quieras.', 'Gracias por conversar conmigo.']), '¿Quieres contarme algo más?'],
    siguiente: 'saludo',
    opciones: ['Sí, otra cosa', 'Por hoy está bien'],
  };
}

export const CIERRE_TEXTOS = [
  'Listo, quedó en tu diario. +5 pts.',
  'Recuerda: cada escalón cuenta.',
];
