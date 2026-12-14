import es, { type Dic } from './es';
import en from './en';
import zh from './zh';
import { getEstado, hoy, sumarDias, useEstado, type Idioma } from '../lib/store';

export const DICS: Record<Idioma, Dic> = { es, en, zh };
export const IDIOMAS: Idioma[] = ['es', 'en', 'zh'];
export type { Dic };

/** Reemplaza {clave} por su valor. */
export function f(plantilla: string, p: Record<string, string | number> = {}): string {
  return plantilla.replace(/\{(\w+)\}/g, (_, k) => (k in p ? String(p[k]) : `{${k}}`));
}

export function useT(): Dic {
  const e = useEstado();
  return DICS[e.ajustes.idioma] ?? es;
}

export function dicActual(): Dic {
  return DICS[getEstado().ajustes.idioma] ?? es;
}

export function nombreDia(t: Dic, dia: string): string {
  const h = hoy();
  if (dia === h) return t.comun.hoy;
  if (dia === sumarDias(h, -1)) return t.comun.ayer;
  const [y, m, d] = dia.split('-').map(Number);
  const fe = new Date(y, m - 1, d);
  const nom = t.fechas.dias[fe.getDay()];
  return f(t.fechas.formato, { dia: nom.charAt(0).toUpperCase() + nom.slice(1), n: d, mes: t.fechas.meses[m - 1] });
}

export function fechaCorta(t: Dic, iso: string): string {
  const fe = new Date(iso);
  return t.codigo === 'zh' ? `${fe.getMonth() + 1}/${fe.getDate()}` : t.codigo === 'en' ? `${t.fechas.meses[fe.getMonth()]} ${fe.getDate()}` : `${fe.getDate()} ${t.fechas.meses[fe.getMonth()]}`;
}
