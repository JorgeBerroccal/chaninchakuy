import { useCallback, useEffect, useRef, useState } from 'react';
import { App as CapApp } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import { NavCtx, PESTANAS, type Ruta } from './lib/nav';
import { escalon, getEstado, puntos, registrarSesion, useEstado } from './lib/store';
import { aplicarTema, alCambiarSistema } from './lib/tema';
import { Celebracion } from './components/Celebracion';
import Camino from './screens/Camino';
import { BarraNav } from './components/BarraNav';
import Bienvenida from './screens/Bienvenida';
import Registro from './screens/Registro';
import Test from './screens/Test';
import Resultado from './screens/Resultado';
import Inicio from './screens/Inicio';
import Diario from './screens/Diario';
import Retos from './screens/Retos';
import Yachay from './screens/Yachay';
import Progreso from './screens/Progreso';
import Ajustes from './screens/Ajustes';

export default function App() {
  const inicial: Ruta = getEstado().perfil ? 'inicio' : 'bienvenida';
  const [pila, setPila] = useState<Ruta[]>([inicial]);
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<number>();
  const ruta = pila[pila.length - 1];
  const e = useEstado();

  // Tema e idioma
  useEffect(() => {
    aplicarTema(e.ajustes.tema);
    if (e.ajustes.tema !== 'sistema') return;
    return alCambiarSistema(() => aplicarTema('sistema'));
  }, [e.ajustes.tema]);
  useEffect(() => {
    document.documentElement.lang = e.ajustes.idioma === 'zh' ? 'zh-CN' : e.ajustes.idioma;
  }, [e.ajustes.idioma]);

  // Celebración al subir de escalón
  const nivel = escalon(puntos(e)).n;
  const celebrar = !!e.perfil && nivel > e.ajustes.nivelVisto && !['test', 'resultado', 'registro'].includes(ruta);

  const ir = useCallback((r: Ruta, op?: { reemplazar?: boolean; reiniciar?: boolean }) => {
    setPila((p) => {
      if (op?.reiniciar) return [r];
      if (PESTANAS.includes(r)) return r === 'inicio' ? ['inicio'] : ['inicio', r];
      if (op?.reemplazar) return [...p.slice(0, -1), r];
      return [...p, r];
    });
  }, []);

  const atras = useCallback(() => {
    setPila((p) => (p.length > 1 ? p.slice(0, -1) : p));
  }, []);

  const aviso = useCallback((t: string) => {
    setToast(t);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(null), 2200);
  }, []);

  // Sesiones de uso (para el registro de la tesis)
  useEffect(() => {
    registrarSesion();
    const onVis = () => document.visibilityState === 'visible' && registrarSesion();
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  // Botón «atrás» de Android
  const pilaRef = useRef(pila);
  pilaRef.current = pila;
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;
    const h = CapApp.addListener('backButton', () => {
      const p = pilaRef.current;
      const actual = p[p.length - 1];
      if (p.length > 1 && actual !== 'resultado') setPila(p.slice(0, -1));
      else CapApp.exitApp();
    });
    return () => {
      h.then((x) => x.remove());
    };
  }, []);

  useEffect(() => {
    document.querySelector('.pantalla')?.scrollTo(0, 0);
  }, [ruta]);

  const conNav = PESTANAS.includes(ruta);

  return (
    <NavCtx.Provider value={{ ruta, ir, atras, aviso }}>
      <div className="app">
        {ruta === 'bienvenida' && <Bienvenida />}
        {ruta === 'registro' && <Registro />}
        {ruta === 'test' && <Test />}
        {ruta === 'resultado' && <Resultado />}
        {ruta === 'inicio' && <Inicio />}
        {ruta === 'diario' && <Diario />}
        {ruta === 'retos' && <Retos />}
        {ruta === 'yachay' && <Yachay />}
        {ruta === 'progreso' && <Progreso />}
        {ruta === 'ajustes' && <Ajustes />}
        {ruta === 'camino' && <Camino />}
        {conNav && <BarraNav />}
        {celebrar && <Celebracion n={nivel} />}
        {toast && (
          <div className="toast" role="status">
            {toast}
          </div>
        )}
      </div>
    </NavCtx.Provider>
  );
}
