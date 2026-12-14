export type Peinado = 'corto' | 'largo' | 'trenzas' | 'rizado' | 'mono' | 'rapado';
export type Accesorio = 'ninguno' | 'chullo' | 'lentes' | 'flor' | 'corona';

export interface AvatarCfg {
  piel: number;
  peinado: Peinado;
  pelo: number;
  fondo: number; // índice en FONDOS; el 5 es el fondo dorado (desbloqueable)
  accesorio: Accesorio;
  marco: boolean; // marco Wari (desbloqueable)
}

export const PIELES = ['#F6D3B3', '#E8B48C', '#C98B5F', '#9C6540', '#6B4128'];
export const PELOS = ['#1E1410', '#4A2C1A', '#7A4A26', '#B8743A', '#8C8C8C'];
export const FONDOS = ['#F6D9CC', '#D7E8EA', '#FBEBC9', '#DDE6CF', '#E5DAF0', 'dorado'];
export const PEINADOS: Peinado[] = ['corto', 'largo', 'trenzas', 'rizado', 'mono', 'rapado'];
export const ACCESORIOS: Accesorio[] = ['ninguno', 'chullo', 'lentes', 'flor', 'corona'];

/** Escalón en el que se desbloquea cada recompensa (índice = escalón - 1). */
export const DESBLOQUEO = {
  chullo: 2,
  lentes: 3,
  flor: 4,
  dorado: 5,
  corona: 6,
  marco: 7,
} as const;

export function accesorioDesbloqueado(a: Accesorio, escalon: number): boolean {
  if (a === 'ninguno') return true;
  return escalon >= DESBLOQUEO[a];
}

export const AVATAR_INICIAL: AvatarCfg = {
  piel: 2,
  peinado: 'corto',
  pelo: 0,
  fondo: 0,
  accesorio: 'ninguno',
  marco: false,
};

export function avatarAlAzar(): AvatarCfg {
  const r = (n: number) => Math.floor(Math.random() * n);
  return {
    piel: r(PIELES.length),
    peinado: PEINADOS[r(PEINADOS.length)],
    pelo: r(4),
    fondo: r(5),
    accesorio: 'ninguno',
    marco: false,
  };
}
