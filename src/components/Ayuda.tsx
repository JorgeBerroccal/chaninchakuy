import { Icon } from './Icon';

export function Ayuda() {
  return (
    <div className="aviso fila" style={{ alignItems: 'flex-start' }}>
      <span style={{ color: 'var(--terracota)', marginTop: 1 }}>
        <Icon name="phone" size={18} />
      </span>
      <p>
        Si te cuesta mucho o te sientes muy mal, hablar con alguien ayuda. Bienestar Universitario de la UNSCH puede orientarte, y la{' '}
        <a href="tel:113" style={{ fontWeight: 700, color: 'var(--terracota-osc)' }}>
          Línea 113, opción 5
        </a>{' '}
        atiende gratis.
      </p>
    </div>
  );
}
