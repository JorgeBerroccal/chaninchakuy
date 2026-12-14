import { createContext, useContext } from 'react';

export type Ruta =
  | 'bienvenida'
  | 'registro'
  | 'test'
  | 'resultado'
  | 'inicio'
  | 'diario'
  | 'retos'
  | 'yachay'
  | 'progreso'
  | 'ajustes'
  | 'camino';

export const PESTANAS: Ruta[] = ['inicio', 'diario', 'retos', 'yachay', 'progreso'];

export interface Nav {
  ruta: Ruta;
  ir: (r: Ruta, opciones?: { reemplazar?: boolean; reiniciar?: boolean }) => void;
  atras: () => void;
  aviso: (texto: string) => void;
}

export const NavCtx = createContext<Nav>({
  ruta: 'inicio',
  ir: () => {},
  atras: () => {},
  aviso: () => {},
});

export const useNav = () => useContext(NavCtx);
