import { useNav } from '../lib/nav';
import { FranjaWari } from '../components/Icon';

export function IlustracionEscalera({ alto = 240 }: { alto?: number }) {
  return (
    <svg role="img" aria-label="Una persona sube una escalinata Wari hacia el sol" width="100%" height={alto} viewBox="0 0 320 240">
      <g stroke="#E3A23B" strokeWidth="6" strokeLinecap="round">
        <path d="M250 14 V30 M250 110 V126 M196 70 H212 M288 70 H304 M212 32 L223 43 M277 97 L288 108 M288 32 L277 43 M223 97 L212 108" />
      </g>
      <circle cx="250" cy="70" r="30" fill="#E3A23B" />
      <rect x="238" y="60" width="7" height="7" fill="#3B2418" />
      <rect x="255" y="60" width="7" height="7" fill="#3B2418" />
      <path d="M236 77 h6 v5 h16 v-5 h6" stroke="#3B2418" strokeWidth="3.5" fill="none" />
      <path d="M20 240 V205 H70 V175 H120 V145 H170 V115 H220 V240 Z" fill="#A63D24" />
      <path d="M32 214 h14 v12 h-8 v-6 h3 M82 184 h14 v12 h-8 v-6 h3 M132 154 h14 v12 h-8 v-6 h3" stroke="#E3A23B" strokeWidth="3" fill="none" />
      <circle cx="145" cy="104" r="9" fill="#3B2418" />
      <path d="M145 114 V131 M145 119 L133 109 M145 119 L157 109 M145 131 L138 145 M145 131 L152 145" stroke="#3B2418" strokeWidth="5.5" fill="none" strokeLinecap="round" />
      <path d="M40 60 l2 -7 l2 7 l7 2 l-7 2 l-2 7 l-2 -7 l-7 -2 z M120 30 l2 -6 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 z" fill="#E3A23B" />
    </svg>
  );
}

export default function Bienvenida() {
  const { ir } = useNav();
  return (
    <div className="pantalla" style={{ display: 'flex', flexDirection: 'column' }}>
      <div style={{ background: 'var(--crema)', paddingTop: 28 }}>
        <IlustracionEscalera />
        <FranjaWari id="wb" alto={14} />
      </div>
      <div className="contenido" style={{ flex: 1, justifyContent: 'space-between', paddingTop: 28 }}>
        <div>
          <p className="etiqueta terracota">Valórate</p>
          <h1 style={{ fontSize: 34, marginTop: 6 }}>Chaninchakuy</h1>
          <p style={{ fontSize: 16, marginTop: 10, color: 'var(--tinta-2)' }}>
            Sube un escalón cada día. Pequeños logros para conocerte, aceptarte y confiar en ti.
          </p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 24 }}>
          <button className="btn" onClick={() => ir('registro')}>
            Empezar
          </button>
          <p className="peq muted" style={{ textAlign: 'center' }}>
            Todo se guarda solo en tu celular.
          </p>
        </div>
      </div>
    </div>
  );
}
