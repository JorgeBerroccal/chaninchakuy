// Escala de autoestima usada en la app (los textos están en src/i18n/*.ts → test.items).
// IMPORTANTE (tesis): el proyecto usa la EAR-P (Rosenberg con los 10 ítems en positivo,
// validada en Perú). Mientras no se copien los ítems exactos de la EAR-P, se usa la versión
// clásica de Rosenberg con los ítems 6–10 puntuados de forma inversa.
// Para cambiar a la EAR-P: reemplaza los textos en los diccionarios y pon todo en `false`.
export const INVERSOS: boolean[] = [false, false, false, false, false, true, true, true, true, true];
export const N_ITEMS = INVERSOS.length;

/** opcion 0..3 = Muy de acuerdo .. Muy en desacuerdo */
export function valorItem(i: number, opcion: number): number {
  const directo = 4 - opcion; // 4,3,2,1
  return INVERSOS[i] ? 5 - directo : directo;
}

export function puntaje(respuestas: number[]): number {
  return respuestas.reduce((s, r, i) => s + valorItem(i, r), 0);
}

// Niveles según el proyecto de tesis: baja 10–19, media 20–29, alta 30–40
export type Nivel = 'baja' | 'media' | 'alta';
export const NIVELES: { id: Nivel; rango: string }[] = [
  { id: 'baja', rango: '10–19' },
  { id: 'media', rango: '20–29' },
  { id: 'alta', rango: '30–40' },
];

export function nivelDe(p: number): Nivel {
  if (p <= 19) return 'baja';
  if (p <= 29) return 'media';
  return 'alta';
}

export const DIAS_ENTRE_TESTS = 28;
