export type Pilar = 'conozco' | 'acepto' | 'confio' | 'respeto';
export const PILARES: Pilar[] = ['conozco', 'acepto', 'confio', 'respeto'];

export interface Reto {
  id: string; // el texto está en el diccionario: dic.retos.textos[id]
  pilar: Pilar;
  pts: number;
}

export const RETOS: Reto[] = [
  { id: 'c1', pilar: 'conozco', pts: 15 },
  { id: 'c2', pilar: 'conozco', pts: 10 },
  { id: 'c3', pilar: 'conozco', pts: 15 },
  { id: 'c4', pilar: 'conozco', pts: 20 },
  { id: 'c5', pilar: 'conozco', pts: 10 },
  { id: 'a1', pilar: 'acepto', pts: 10 },
  { id: 'a2', pilar: 'acepto', pts: 15 },
  { id: 'a3', pilar: 'acepto', pts: 15 },
  { id: 'a4', pilar: 'acepto', pts: 15 },
  { id: 'a5', pilar: 'acepto', pts: 20 },
  { id: 'f1', pilar: 'confio', pts: 20 },
  { id: 'f2', pilar: 'confio', pts: 20 },
  { id: 'f3', pilar: 'confio', pts: 15 },
  { id: 'f4', pilar: 'confio', pts: 15 },
  { id: 'f5', pilar: 'confio', pts: 20 },
  { id: 'r1', pilar: 'respeto', pts: 15 },
  { id: 'r2', pilar: 'respeto', pts: 15 },
  { id: 'r3', pilar: 'respeto', pts: 20 },
  { id: 'r4', pilar: 'respeto', pts: 10 },
  { id: 'r5', pilar: 'respeto', pts: 15 },
];

export const RETOS_SEMANA: Reto[] = [
  { id: 's1', pilar: 'conozco', pts: 40 },
  { id: 's2', pilar: 'acepto', pts: 30 },
  { id: 's3', pilar: 'confio', pts: 50 },
];

export const TOTAL_ESCALONES = 7;
export const PTS_POR_ESCALON = 200;
