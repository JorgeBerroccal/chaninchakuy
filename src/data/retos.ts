export type Pilar = 'Me conozco' | 'Me acepto' | 'Confío en mí' | 'Me respeto';
export const PILARES: Pilar[] = ['Me conozco', 'Me acepto', 'Confío en mí', 'Me respeto'];

export interface Reto {
  id: string;
  titulo: string;
  pilar: Pilar;
  pts: number;
}

export const RETOS: Reto[] = [
  { id: 'c1', titulo: 'Escribe 3 cualidades tuyas', pilar: 'Me conozco', pts: 15 },
  { id: 'c2', titulo: 'Anota qué te dio energía hoy', pilar: 'Me conozco', pts: 10 },
  { id: 'c3', titulo: 'Recuerda un reto que superaste y escríbelo', pilar: 'Me conozco', pts: 15 },
  { id: 'c4', titulo: 'Pregunta a un amigo qué valora de ti', pilar: 'Me conozco', pts: 20 },
  { id: 'c5', titulo: 'Escribe una meta pequeña para esta semana', pilar: 'Me conozco', pts: 10 },
  { id: 'a1', titulo: 'Perdona un error tuyo sin culparte', pilar: 'Me acepto', pts: 10 },
  { id: 'a2', titulo: 'Mírate al espejo y di algo amable', pilar: 'Me acepto', pts: 15 },
  { id: 'a3', titulo: 'Acepta un cumplido sin quitarle valor', pilar: 'Me acepto', pts: 15 },
  { id: 'a4', titulo: 'Escribe algo de ti que ya no quieres criticar', pilar: 'Me acepto', pts: 15 },
  { id: 'a5', titulo: 'Hoy no te compares con nadie en redes', pilar: 'Me acepto', pts: 20 },
  { id: 'f1', titulo: 'Da tu opinión una vez en clase', pilar: 'Confío en mí', pts: 20 },
  { id: 'f2', titulo: 'Haz una pregunta al docente', pilar: 'Confío en mí', pts: 20 },
  { id: 'f3', titulo: 'Empieza esa tarea que vienes postergando (15 min)', pilar: 'Confío en mí', pts: 15 },
  { id: 'f4', titulo: 'Saluda primero a alguien nuevo', pilar: 'Confío en mí', pts: 15 },
  { id: 'f5', titulo: 'Cumple una promesa que te hiciste', pilar: 'Confío en mí', pts: 20 },
  { id: 'r1', titulo: 'Corre o camina 20 minutos', pilar: 'Me respeto', pts: 15 },
  { id: 'r2', titulo: 'Duerme 7 horas esta noche', pilar: 'Me respeto', pts: 15 },
  { id: 'r3', titulo: 'Di «no» a algo que no quieres hacer', pilar: 'Me respeto', pts: 20 },
  { id: 'r4', titulo: 'Toma agua y come a tus horas', pilar: 'Me respeto', pts: 10 },
  { id: 'r5', titulo: 'Desconéctate del celular 1 hora', pilar: 'Me respeto', pts: 15 },
];

export const RETOS_SEMANA: Reto[] = [
  { id: 's1', titulo: 'Anota tus logros 5 días esta semana', pilar: 'Me conozco', pts: 40 },
  { id: 's2', titulo: 'Habla con Yachay 3 veces esta semana', pilar: 'Me acepto', pts: 30 },
  { id: 's3', titulo: 'Cumple 10 retos diarios esta semana', pilar: 'Confío en mí', pts: 50 },
];

export const ESCALONES = [
  'Primer paso',
  'Autoconocimiento',
  'Autoconfianza',
  'Autoaceptación',
  'Autorrespeto',
  'Valentía',
  'Chaninchakuy',
];
export const PTS_POR_ESCALON = 200;

export const FRASES = [
  'Cada escalón cuenta. Hoy subes uno más.',
  'No tienes que ser perfecto para valer mucho.',
  'Háblate como le hablarías a un buen amigo.',
  'Un error es un paso, no tu identidad.',
  'Lo que hoy te cuesta, mañana será tu fuerza.',
  'Pequeños logros, gran camino.',
  'Mereces el mismo respeto que das a los demás.',
];
