import type { ReactNode } from 'react';

export function Hoja({ titulo, onCerrar, children, id }: { titulo: string; onCerrar: () => void; children: ReactNode; id: string }) {
  return (
    <div className="velo" onClick={onCerrar}>
      <div className="hoja" role="dialog" aria-modal="true" aria-labelledby={id} onClick={(e) => e.stopPropagation()} style={{ maxHeight: '88%', overflowY: 'auto' }}>
        <div aria-hidden="true" style={{ width: 40, height: 5, borderRadius: 3, background: 'var(--arena-2)', alignSelf: 'center', marginTop: -6 }} />
        <h2 id={id} style={{ fontSize: 19 }}>
          {titulo}
        </h2>
        {children}
      </div>
    </div>
  );
}
