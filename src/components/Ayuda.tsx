import { useT } from '../i18n';
import { Icon } from './Icon';

export function Ayuda() {
  const t = useT();
  const [antes, despues] = t.ayuda.texto.split('{linea}');
  return (
    <div className="aviso fila" style={{ alignItems: 'flex-start' }}>
      <span style={{ color: 'var(--terracota)', marginTop: 1 }}>
        <Icon name="phone" size={18} />
      </span>
      <p>
        {antes}
        <a href="tel:113" style={{ fontWeight: 700, color: 'var(--terracota-osc)' }}>
          {t.ayuda.linea}
        </a>
        {despues}
      </p>
    </div>
  );
}
