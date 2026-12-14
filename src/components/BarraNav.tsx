import { useNav, type Ruta } from '../lib/nav';
import { Icon } from './Icon';
import { useT } from '../i18n';

const ITEMS: { ruta: Ruta & ('inicio' | 'diario' | 'retos' | 'yachay' | 'progreso'); icon: string }[] = [
  { ruta: 'inicio', icon: 'home' },
  { ruta: 'diario', icon: 'book' },
  { ruta: 'retos', icon: 'flag' },
  { ruta: 'yachay', icon: 'chat' },
  { ruta: 'progreso', icon: 'chart' },
];

export function BarraNav() {
  const { ruta, ir } = useNav();
  const t = useT();
  return (
    <nav className="nav">
      {ITEMS.map((it) => (
        <button key={it.ruta} aria-current={ruta === it.ruta ? 'page' : undefined} onClick={() => ir(it.ruta)}>
          <span className="bola">
            <Icon name={it.icon} size={22} />
          </span>
          {t.nav[it.ruta]}
        </button>
      ))}
    </nav>
  );
}
