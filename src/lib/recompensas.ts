import type { AvatarCfg } from '../data/avatar';

/** Avatar con la recompensa del escalón n puesta (para vista previa o para usarla). */
export function conRecompensa(a: AvatarCfg, n: number): AvatarCfg {
  switch (n) {
    case 2:
      return { ...a, accesorio: 'chullo' };
    case 3:
      return { ...a, accesorio: 'lentes' };
    case 4:
      return { ...a, accesorio: 'flor' };
    case 5:
      return { ...a, fondo: 5 };
    case 6:
      return { ...a, accesorio: 'corona' };
    case 7:
      return { ...a, marco: true };
    default:
      return a;
  }
}
