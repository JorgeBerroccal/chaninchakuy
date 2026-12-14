import { Capacitor } from '@capacitor/core';
import { Directory, Encoding, Filesystem } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { DIAS_ENTRE_TESTS, ITEMS, valorItem } from '../data/escala';
import { RETOS, RETOS_SEMANA } from '../data/retos';
import { hoy, type Estado } from './store';

function csv(filas: (string | number | null | undefined)[][]): string {
  return filas
    .map((f) =>
      f
        .map((v) => {
          const s = v === null || v === undefined ? '' : String(v);
          return /[",;\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
        })
        .join(','),
    )
    .join('\n');
}

/** CSV anónimo para la tesis: una fila por medición y un resumen de uso por día. */
export function construirCSV(e: Estado): { mediciones: string; uso: string } {
  const cod = e.perfil?.codigo ?? '';
  const inicio = e.mediciones[0]?.fecha;
  const med = [
    ['codigo', 'fecha', 'semana', 'puntaje', 'nivel', 'sexo', 'edad', 'ciclo', ...Array.from({ length: 10 }, (_, i) => `item${i + 1}`)],
    ...e.mediciones.map((m) => [
      cod,
      hoy(new Date(m.fecha)),
      inicio ? Math.round((Date.parse(m.fecha) - Date.parse(inicio)) / (7 * 86400000)) : 0,
      m.puntaje,
      m.nivel,
      e.perfil?.sexo,
      e.perfil?.edad,
      e.perfil?.ciclo,
      ...m.respuestas.map((r, i) => valorItem(ITEMS[i], r)),
    ]),
  ];

  const dias = new Map<string, { sesiones: number; logros: number; retos: number; charlas: number; pts: number; animo: number | null }>();
  const fila = (d: string) => {
    if (!dias.has(d)) dias.set(d, { sesiones: 0, logros: 0, retos: 0, charlas: 0, pts: 0, animo: null });
    return dias.get(d)!;
  };
  e.eventos.forEach((ev) => {
    const d = hoy(new Date(ev.ts));
    if (ev.tipo === 'sesion') fila(d).sesiones++;
    if (ev.tipo === 'yachay') fila(d).charlas++;
  });
  e.diario.forEach((en) => {
    const f = fila(en.dia);
    f.logros = en.logros.length;
    f.animo = en.animo;
  });
  e.retos.forEach((r) => {
    const f = fila(r.dia);
    if (RETOS.some((x) => x.id === r.retoId) || RETOS_SEMANA.some((x) => x.id === r.retoId)) f.retos++;
    f.pts += r.pts;
  });
  const uso = [
    ['codigo', 'fecha', 'sesiones', 'logros', 'retos', 'charlas_yachay', 'puntos_retos', 'animo_1a5'],
    ...[...dias.entries()]
      .sort(([a], [b]) => (a < b ? -1 : 1))
      .map(([d, f]) => [cod, d, f.sesiones, f.logros, f.retos, f.charlas, f.pts, f.animo]),
  ];
  return { mediciones: csv(med), uso: csv(uso) };
}

export async function exportar(e: Estado): Promise<string> {
  const { mediciones, uso } = construirCSV(e);
  const cod = e.perfil?.codigo ?? 'datos';
  const stamp = hoy();
  const nombres = [`chaninchakuy_${cod}_mediciones_${stamp}.csv`, `chaninchakuy_${cod}_uso_${stamp}.csv`];
  const contenidos = [mediciones, uso];

  if (Capacitor.isNativePlatform()) {
    const uris: string[] = [];
    for (let i = 0; i < nombres.length; i++) {
      const r = await Filesystem.writeFile({
        path: nombres[i],
        data: '﻿' + contenidos[i],
        directory: Directory.Cache,
        encoding: Encoding.UTF8,
      });
      uris.push(r.uri);
    }
    await Share.share({
      title: 'Datos de Chaninchakuy',
      text: `Datos anónimos (${cod}). Intervalo entre tests: ${DIAS_ENTRE_TESTS} días.`,
      files: uris,
      dialogTitle: 'Enviar mis datos',
    });
    return 'Listo: elige dónde guardar o enviar tus archivos.';
  }

  // Navegador: descarga directa
  nombres.forEach((n, i) => {
    const blob = new Blob(['﻿' + contenidos[i]], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = n;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
  return 'Se descargaron 2 archivos CSV.';
}
