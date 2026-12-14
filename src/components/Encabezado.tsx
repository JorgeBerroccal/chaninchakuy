import type { ReactNode } from 'react';
import { FranjaWari, Icon } from './Icon';
import { useNav } from '../lib/nav';

export function Encabezado({
  titulo,
  sub,
  derecha,
  izquierda,
  volver,
  id,
}: {
  titulo: ReactNode;
  sub?: ReactNode;
  derecha?: ReactNode;
  izquierda?: ReactNode;
  volver?: boolean;
  id: string;
}) {
  const { atras } = useNav();
  return (
    <header className="encabezado">
      <div className="encabezado-fila">
        {volver && (
          <button className="icono-btn" onClick={atras} aria-label="Volver">
            <Icon name="back" />
          </button>
        )}
        {izquierda}
        <div style={{ flex: 1, minWidth: 0 }}>
          <h1>{titulo}</h1>
          {sub && <p className="sub">{sub}</p>}
        </div>
        {derecha}
      </div>
      <FranjaWari id={id} />
    </header>
  );
}
