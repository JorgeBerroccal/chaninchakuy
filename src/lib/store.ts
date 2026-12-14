import { useSyncExternalStore } from 'react';
import { DIAS_ENTRE_TESTS, nivelDe, type Nivel } from '../data/escala';
import { TOTAL_ESCALONES, PTS_POR_ESCALON, PILARES, RETOS, RETOS_SEMANA, type Pilar, type Reto } from '../data/retos';
import { AVATAR_INICIAL, type AvatarCfg } from '../data/avatar';

export type Idioma = 'es' | 'en' | 'zh';
export type Tema = 'sistema' | 'claro' | 'oscuro';
export interface Ajustes {
  idioma: Idioma;
  tema: Tema;
  leerVoz: boolean;
  nivelVisto: number; // último escalón celebrado
}

// ---------- Tipos ----------
export interface Perfil {
  nombre: string;
  codigo: string; // código anónimo para exportar datos
  edad?: number;
  sexo?: string;
  ciclo?: string; // (versiones anteriores)
  avatar: AvatarCfg;
  creado: string; // ISO
}

export interface Medicion {
  fecha: string; // ISO
  respuestas: number[];
  puntaje: number;
  nivel: Nivel;
}

export interface EntradaDiario {
  dia: string; // YYYY-MM-DD
  logros: string[];
  animo: number | null; // 1..5
}

export interface RetoCumplido {
  dia: string;
  retoId: string;
  pts: number;
}

export type TipoEvento = 'sesion' | 'diario' | 'reto' | 'yachay' | 'logro_yachay' | 'test';
export interface Evento {
  ts: string;
  tipo: TipoEvento;
}

export interface Estado {
  version: 1;
  perfil: Perfil | null;
  mediciones: Medicion[];
  diario: EntradaDiario[];
  retos: RetoCumplido[];
  eventos: Evento[];
  ultimaSesion: string | null;
  ajustes: Ajustes;
}

const KEY = 'chaninchakuy.v1';

const vacio: Estado = {
  version: 1,
  perfil: null,
  mediciones: [],
  diario: [],
  retos: [],
  eventos: [],
  ultimaSesion: null,
  ajustes: { idioma: idiomaDispositivo(), tema: 'sistema', leerVoz: true, nivelVisto: 1 },
};

function idiomaDispositivo(): Idioma {
  const l = (typeof navigator !== 'undefined' ? navigator.language : 'es').toLowerCase();
  if (l.startsWith('zh')) return 'zh';
  if (l.startsWith('en')) return 'en';
  return 'es';
}

function cargar(): Estado {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...vacio };
    const data = JSON.parse(raw);
    const e: Estado = { ...vacio, ...data, ajustes: { ...vacio.ajustes, ...(data.ajustes ?? {}) } };
    if (e.perfil && !e.perfil.avatar) e.perfil = { ...e.perfil, avatar: { ...AVATAR_INICIAL } };
    return e;
  } catch {
    return { ...vacio };
  }
}

let estado: Estado = cargar();
const oyentes = new Set<() => void>();

function guardar(nuevo: Estado) {
  estado = nuevo;
  try {
    localStorage.setItem(KEY, JSON.stringify(estado));
  } catch {
    /* almacenamiento lleno o no disponible */
  }
  oyentes.forEach((f) => f());
}

export function useEstado(): Estado {
  return useSyncExternalStore(
    (cb) => {
      oyentes.add(cb);
      return () => oyentes.delete(cb);
    },
    () => estado,
  );
}

export function getEstado() {
  return estado;
}

// ---------- Fechas ----------
export function hoy(d = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function sumarDias(dia: string, n: number): string {
  const [y, m, d] = dia.split('-').map(Number);
  const f = new Date(y, m - 1, d);
  f.setDate(f.getDate() + n);
  return hoy(f);
}

export function diasEntre(a: string, b: string): number {
  const [y1, m1, d1] = a.split('-').map(Number);
  const [y2, m2, d2] = b.split('-').map(Number);
  return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86400000);
}

export function lunesDe(dia: string): string {
  const [y, m, d] = dia.split('-').map(Number);
  const f = new Date(y, m - 1, d);
  const dow = (f.getDay() + 6) % 7; // 0 = lunes
  return sumarDias(dia, -dow);
}

// ---------- Acciones ----------
function evento(tipo: TipoEvento, base: Estado = estado): Evento[] {
  return [...base.eventos, { ts: new Date().toISOString(), tipo }];
}

function codigoAnonimo(): string {
  const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let s = '';
  for (let i = 0; i < 5; i++) s += abc[Math.floor(Math.random() * abc.length)];
  return 'CH-' + s;
}

export function cambiarAjustes(c: Partial<Ajustes>) {
  guardar({ ...estado, ajustes: { ...estado.ajustes, ...c } });
}

export function registrar(datos: Omit<Perfil, 'codigo' | 'creado'>) {
  guardar({
    ...estado,
    perfil: { ...datos, codigo: codigoAnonimo(), creado: new Date().toISOString() },
  });
  registrarSesion(true);
}

export function actualizarPerfil(cambios: Partial<Perfil>) {
  if (!estado.perfil) return;
  guardar({ ...estado, perfil: { ...estado.perfil, ...cambios } });
}

/** Registra una sesión de uso si pasaron más de 30 min desde la última. */
export function registrarSesion(forzar = false) {
  if (!estado.perfil) return;
  const ahora = Date.now();
  const ult = estado.ultimaSesion ? Date.parse(estado.ultimaSesion) : 0;
  if (!forzar && ahora - ult < 30 * 60 * 1000) {
    guardar({ ...estado, ultimaSesion: new Date().toISOString() });
    return;
  }
  guardar({ ...estado, ultimaSesion: new Date().toISOString(), eventos: evento('sesion') });
}

export function guardarMedicion(respuestas: number[], puntaje: number) {
  const m: Medicion = { fecha: new Date().toISOString(), respuestas, puntaje, nivel: nivelDe(puntaje) };
  guardar({ ...estado, mediciones: [...estado.mediciones, m], eventos: evento('test') });
  return m;
}

export function entradaDe(dia: string): EntradaDiario | undefined {
  return estado.diario.find((e) => e.dia === dia);
}

export function guardarDiario(dia: string, logros: string[], animo: number | null) {
  const limpios = logros.map((l) => l.trim()).filter(Boolean);
  const otras = estado.diario.filter((e) => e.dia !== dia);
  const nueva: EntradaDiario = { dia, logros: limpios, animo };
  guardar({
    ...estado,
    diario: [...otras, nueva].sort((a, b) => (a.dia < b.dia ? 1 : -1)),
    eventos: evento('diario'),
  });
}

export function agregarLogro(texto: string, origen: 'yachay' | 'inicio' = 'inicio') {
  const dia = hoy();
  const e = entradaDe(dia);
  const logros = [...(e?.logros ?? []), texto.trim()].filter(Boolean);
  const otras = estado.diario.filter((x) => x.dia !== dia);
  guardar({
    ...estado,
    diario: [...otras, { dia, logros, animo: e?.animo ?? null }].sort((a, b) => (a.dia < b.dia ? 1 : -1)),
    eventos: evento(origen === 'yachay' ? 'logro_yachay' : 'diario'),
  });
}

export function retoCumplido(retoId: string, dia = hoy()): boolean {
  if (retoId.startsWith('s')) {
    const lunes = lunesDe(dia);
    return estado.retos.some((r) => r.retoId === retoId && lunesDe(r.dia) === lunes);
  }
  return estado.retos.some((r) => r.retoId === retoId && r.dia === dia);
}

export function alternarReto(reto: Reto) {
  const dia = hoy();
  if (retoCumplido(reto.id, dia)) {
    const lunes = lunesDe(dia);
    guardar({
      ...estado,
      retos: estado.retos.filter((r) =>
        reto.id.startsWith('s') ? !(r.retoId === reto.id && lunesDe(r.dia) === lunes) : !(r.retoId === reto.id && r.dia === dia),
      ),
    });
  } else {
    guardar({
      ...estado,
      retos: [...estado.retos, { dia, retoId: reto.id, pts: reto.pts }],
      eventos: evento('reto'),
    });
  }
}

export function registrarCharla() {
  guardar({ ...estado, eventos: evento('yachay') });
}

export function borrarTodo() {
  guardar({ ...vacio, ajustes: { ...estado.ajustes, nivelVisto: 1 } });
}

// ---------- Cálculos ----------
function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** 4 retos del día, uno por pilar, elegidos de forma estable según la fecha. */
export function retosDelDia(dia = hoy()): Reto[] {
  return PILARES.map((p, i) => {
    const del = RETOS.filter((r) => r.pilar === p);
    return del[hash(dia + ':' + i) % del.length];
  }).sort((a, b) => hash(dia + a.id) - hash(dia + b.id));
}

export function progresoSemanal(retoId: string, e: Estado = estado): { actual: number; meta: number } {
  const lunes = lunesDe(hoy());
  const enSemana = (dia: string) => lunesDe(dia) === lunes;
  if (retoId === 's1') {
    return { actual: e.diario.filter((d) => enSemana(d.dia) && d.logros.length > 0).length, meta: 5 };
  }
  if (retoId === 's2') {
    return { actual: e.eventos.filter((ev) => ev.tipo === 'yachay' && enSemana(hoy(new Date(ev.ts)))).length, meta: 3 };
  }
  return { actual: e.retos.filter((r) => !r.retoId.startsWith('s') && enSemana(r.dia)).length, meta: 10 };
}

export function puntos(e: Estado = estado): number {
  const diario = e.diario.filter((d) => d.logros.length > 0).length * 10;
  const retos = e.retos.reduce((s, r) => s + r.pts, 0);
  const tests = e.mediciones.length * 30;
  const yachay = e.eventos.filter((ev) => ev.tipo === 'logro_yachay').length * 5;
  return diario + retos + tests + yachay;
}

export function escalon(pts: number) {
  const n = Math.min(TOTAL_ESCALONES, Math.floor(pts / PTS_POR_ESCALON) + 1);
  const max = n === TOTAL_ESCALONES;
  const enEscalon = max ? PTS_POR_ESCALON : pts - (n - 1) * PTS_POR_ESCALON;
  return { n, enEscalon, meta: PTS_POR_ESCALON, max };
}

/** Puntos necesarios para llegar al escalón n */
export function ptsParaEscalon(n: number) {
  return (n - 1) * PTS_POR_ESCALON;
}

function diasActivos(e: Estado): Set<string> {
  const s = new Set<string>();
  e.diario.forEach((d) => d.logros.length && s.add(d.dia));
  e.retos.forEach((r) => s.add(r.dia));
  e.eventos.forEach((ev) => (ev.tipo === 'logro_yachay' || ev.tipo === 'yachay') && s.add(hoy(new Date(ev.ts))));
  return s;
}

export function racha(e: Estado = estado): number {
  const activos = diasActivos(e);
  let dia = hoy();
  if (!activos.has(dia)) dia = sumarDias(dia, -1);
  let n = 0;
  while (activos.has(dia)) {
    n++;
    dia = sumarDias(dia, -1);
  }
  return n;
}

export function mejorRacha(e: Estado = estado): number {
  const dias = [...diasActivos(e)].sort();
  let best = 0;
  let cur = 0;
  let prev = '';
  for (const d of dias) {
    cur = prev && diasEntre(prev, d) === 1 ? cur + 1 : 1;
    best = Math.max(best, cur);
    prev = d;
  }
  return best;
}

export function totalLogros(e: Estado = estado): number {
  return e.diario.reduce((s, d) => s + d.logros.length, 0);
}

export function totalRetos(e: Estado = estado): number {
  return e.retos.filter((r) => !r.retoId.startsWith('s')).length;
}

export function pilaresPct(e: Estado = estado): Record<Pilar, number> {
  const desde = sumarDias(hoy(), -27);
  const out = {} as Record<Pilar, number>;
  PILARES.forEach((p) => {
    const n = e.retos.filter((r) => {
      if (r.dia < desde) return false;
      const reto = [...RETOS, ...RETOS_SEMANA].find((x) => x.id === r.retoId);
      return reto?.pilar === p;
    }).length;
    out[p] = Math.min(100, Math.round((n / 7) * 100)); // meta: 7 retos por pilar cada 4 semanas
  });
  return out;
}

export function ultimaMedicion(e: Estado = estado): Medicion | undefined {
  return e.mediciones[e.mediciones.length - 1];
}

export function diasParaTest(e: Estado = estado): number {
  const u = ultimaMedicion(e);
  if (!u) return 0;
  const pasados = diasEntre(hoy(new Date(u.fecha)), hoy());
  return Math.max(0, DIAS_ENTRE_TESTS - pasados);
}

export function diasDeUso(e: Estado = estado): number {
  return new Set(e.eventos.map((ev) => hoy(new Date(ev.ts)))).size;
}

export interface Insignia {
  id: string;
  ganada: boolean;
}

export function insignias(e: Estado = estado): Insignia[] {
  const retos = totalRetos(e);
  const logros = totalLogros(e);
  const best = mejorRacha(e);
  const charlas = e.eventos.filter((ev) => ev.tipo === 'yachay').length;
  const valiente = e.retos.filter((r) => RETOS.find((x) => x.id === r.retoId)?.pilar === 'confio').length;
  const pts = puntos(e);
  return [
    { id: 'test', ganada: e.mediciones.length >= 1 },
    { id: 'reto1', ganada: retos >= 1 },
    { id: 'logro1', ganada: logros >= 1 },
    { id: 'charla', ganada: charlas >= 1 },
    { id: 'r3', ganada: best >= 3 },
    { id: 'r7', ganada: best >= 7 },
    { id: 'valiente', ganada: valiente >= 5 },
    { id: 'retos10', ganada: retos >= 10 },
    { id: 'logros30', ganada: logros >= 30 },
    { id: 'esc3', ganada: pts >= 2 * PTS_POR_ESCALON },
    { id: 'test2', ganada: e.mediciones.length >= 2 },
    { id: 'r30', ganada: best >= 30 },
  ];
}
