import { Capacitor } from '@capacitor/core';
import { StatusBar, Style } from '@capacitor/status-bar';
import type { Tema } from './store';

const media = typeof window !== 'undefined' ? window.matchMedia('(prefers-color-scheme: dark)') : null;

export function temaEfectivo(t: Tema): 'claro' | 'oscuro' {
  if (t === 'sistema') return media?.matches ? 'oscuro' : 'claro';
  return t;
}

export function aplicarTema(t: Tema) {
  const ef = temaEfectivo(t);
  document.documentElement.dataset.tema = ef;
  const color = ef === 'oscuro' ? '#2A1F19' : '#F6EBD9';
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', color);
  if (Capacitor.isNativePlatform()) {
    StatusBar.setStyle({ style: ef === 'oscuro' ? Style.Dark : Style.Light }).catch(() => {});
    StatusBar.setBackgroundColor({ color }).catch(() => {});
  }
}

export function alCambiarSistema(cb: () => void): () => void {
  if (!media) return () => {};
  media.addEventListener('change', cb);
  return () => media.removeEventListener('change', cb);
}
