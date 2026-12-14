import { useNav, type Ruta } from '../lib/nav';
import { Icon } from './Icon';

const ITEMS: { ruta: Ruta; label: string; icon: string }[] = [
  { ruta: 'inicio', label: 'Inicio', icon: 'home' },
  { ruta: 'diario', label: 'Diario', icon: 'book' },
  { ruta: 'retos', label: 'Retos', icon: 'flag' },
  { ruta: 'yachay', label: 'Yachay', icon: 'chat' },
  { ruta: 'progreso', label: 'Progreso', icon: 'chart' },
];

export function BarraNav() {
  const { ruta, ir } = useNav();
  return (
    <nav className="nav" aria-label="Navegación principal">
      {ITEMS.map((it) => (
        <button key={it.ruta} aria-current={ruta === it.ruta ? 'page' : undefined} onClick={() => ir(it.ruta)}>
          <span className="bola">
            <Icon name={it.icon} size={22} />
          </span>
          {it.label}
        </button>
      ))}
    </nav>
  );
}
