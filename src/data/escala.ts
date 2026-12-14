// Escala de autoestima usada en la app.
// IMPORTANTE (tesis): el proyecto usa la EAR-P (Escala de Autoestima de Rosenberg con
// los 10 ítems redactados en positivo, validada en universitarios peruanos).
// Mientras no se copien aquí los ítems exactos de la EAR-P, se usa la versión clásica
// de Rosenberg en español, con los ítems negativos puntuados de forma inversa.
// Para cambiar a la EAR-P: reemplaza los textos y pon `inverso: false` en todos.

export interface Item {
  texto: string;
  inverso: boolean;
}

export const ITEMS: Item[] = [
  { texto: 'Siento que soy una persona digna de aprecio, al menos en igual medida que los demás.', inverso: false },
  { texto: 'Estoy convencido de que tengo cualidades buenas.', inverso: false },
  { texto: 'Soy capaz de hacer las cosas tan bien como la mayoría de la gente.', inverso: false },
  { texto: 'Tengo una actitud positiva hacia mí mismo.', inverso: false },
  { texto: 'En general, estoy satisfecho conmigo mismo.', inverso: false },
  { texto: 'Siento que no tengo mucho de lo que estar orgulloso.', inverso: true },
  { texto: 'En general, me inclino a pensar que soy un fracasado.', inverso: true },
  { texto: 'Me gustaría poder sentir más respeto por mí mismo.', inverso: true },
  { texto: 'Hay veces que realmente pienso que soy un inútil.', inverso: true },
  { texto: 'A veces creo que no soy buena persona.', inverso: true },
];

// Opciones de respuesta (índice 0..3). Valor directo: 4..1
export const OPCIONES = ['Muy de acuerdo', 'De acuerdo', 'En desacuerdo', 'Muy en desacuerdo'];

export function valorItem(item: Item, opcion: number): number {
  const directo = 4 - opcion; // 4,3,2,1
  return item.inverso ? 5 - directo : directo;
}

export function puntaje(respuestas: number[]): number {
  return respuestas.reduce((s, r, i) => s + valorItem(ITEMS[i], r), 0);
}

// Niveles según el proyecto de tesis: baja 10–19, media 20–29, alta 30–40
export type Nivel = 'baja' | 'media' | 'alta';
export const NIVELES: { id: Nivel; nombre: string; rango: string; min: number; max: number }[] = [
  { id: 'baja', nombre: 'Por fortalecer', rango: '10–19', min: 10, max: 19 },
  { id: 'media', nombre: 'Media', rango: '20–29', min: 20, max: 29 },
  { id: 'alta', nombre: 'Elevada', rango: '30–40', min: 30, max: 40 },
];

export function nivelDe(p: number): Nivel {
  if (p <= 19) return 'baja';
  if (p <= 29) return 'media';
  return 'alta';
}

export const DIAS_ENTRE_TESTS = 28;
