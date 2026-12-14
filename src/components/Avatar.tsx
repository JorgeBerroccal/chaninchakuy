import { useId } from 'react';
import { FONDOS, PELOS, PIELES, type AvatarCfg } from '../data/avatar';

function oscurecer(hex: string, f = 0.85) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.round(((n >> 16) & 255) * f);
  const g = Math.round(((n >> 8) & 255) * f);
  const b = Math.round((n & 255) * f);
  return `rgb(${r},${g},${b})`;
}

export function Avatar({ cfg, size = 46, titulo }: { cfg: AvatarCfg; size?: number; titulo?: string }) {
  const id = useId().replace(/:/g, '');
  const piel = PIELES[cfg.piel] ?? PIELES[0];
  const pelo = PELOS[cfg.pelo] ?? PELOS[0];
  const fondo = FONDOS[cfg.fondo] ?? FONDOS[0];
  const p = cfg.peinado;
  const chullo = cfg.accesorio === 'chullo';

  return (
    <svg
      className="avatar-img"
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role={titulo ? 'img' : undefined}
      aria-label={titulo}
      aria-hidden={titulo ? undefined : true}
    >
      <defs>
        <clipPath id={`c${id}`}>
          <circle cx="50" cy="50" r="50" />
        </clipPath>
        <radialGradient id={`g${id}`} cx="50%" cy="35%" r="70%">
          <stop offset="0" stopColor="#FFE6A6" />
          <stop offset="0.6" stopColor="#E3A23B" />
          <stop offset="1" stopColor="#B8741F" />
        </radialGradient>
      </defs>
      <g clipPath={`url(#c${id})`}>
        <rect width="100" height="100" fill={fondo === 'dorado' ? `url(#g${id})` : fondo} />
        {fondo === 'dorado' && (
          <g fill="#FFF3CF" opacity="0.7">
            <path d="M14 22 l2 -6 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 z" />
            <path d="M82 30 l1.5 -4.5 l1.5 4.5 l4.5 1.5 l-4.5 1.5 l-1.5 4.5 l-1.5 -4.5 l-4.5 -1.5 z" />
          </g>
        )}

        {/* Corona de sol (detrás de la cabeza) */}
        {cfg.accesorio === 'corona' && (
          <g fill="#E3A23B" stroke="#B8741F" strokeWidth="1.2">
            {Array.from({ length: 9 }, (_, i) => {
              const a = Math.PI + (i * Math.PI) / 8;
              const x1 = 50 + Math.cos(a - 0.12) * 24;
              const y1 = 44 + Math.sin(a - 0.12) * 24;
              const x2 = 50 + Math.cos(a) * 38;
              const y2 = 44 + Math.sin(a) * 38;
              const x3 = 50 + Math.cos(a + 0.12) * 24;
              const y3 = 44 + Math.sin(a + 0.12) * 24;
              return <path key={i} d={`M${x1} ${y1} L${x2} ${y2} L${x3} ${y3} Z`} />;
            })}
          </g>
        )}

        {/* Cabello de atrás */}
        {!chullo && p === 'largo' && <path d="M24 46 C22 24 36 15 50 15 C64 15 78 24 76 46 L79 84 L21 84 Z" fill={pelo} />}
        {!chullo && p === 'mono' && <circle cx="50" cy="17" r="10" fill={pelo} />}
        {p === 'trenzas' && (
          <g fill={pelo}>
            {[56, 64, 72, 80].map((y) => (
              <g key={y}>
                <ellipse cx="25" cy={y} rx="5" ry="5" />
                <ellipse cx="75" cy={y} rx="5" ry="5" />
              </g>
            ))}
            <rect x="21" y="84" width="8" height="4" rx="2" fill="#E3A23B" />
            <rect x="71" y="84" width="8" height="4" rx="2" fill="#E3A23B" />
          </g>
        )}

        {/* Cuerpo */}
        <rect x="43" y="60" width="14" height="16" fill={oscurecer(piel, 0.9)} />
        <path d="M16 104 C16 82 31 73 50 73 C69 73 84 82 84 104 Z" fill="#A63D24" />
        <path d="M36 75 L40 81 L44 76 L48 82 L52 76 L56 82 L60 76 L64 81" stroke="#E3A23B" strokeWidth="2.6" fill="none" strokeLinejoin="round" />

        {/* Cara */}
        <circle cx="29" cy="48" r="5" fill={oscurecer(piel, 0.93)} />
        <circle cx="71" cy="48" r="5" fill={oscurecer(piel, 0.93)} />
        <ellipse cx="50" cy="46" rx="21" ry="23" fill={piel} />
        <circle cx="39" cy="55" r="3.6" fill="#E57B6A" opacity="0.32" />
        <circle cx="61" cy="55" r="3.6" fill="#E57B6A" opacity="0.32" />
        <ellipse cx="42" cy="47.5" rx="2.5" ry="3" fill="#2A1A12" />
        <ellipse cx="58" cy="47.5" rx="2.5" ry="3" fill="#2A1A12" />
        <path d="M38.5 41.5 q3.5 -2 7 0 M54.5 41.5 q3.5 -2 7 0" stroke={oscurecer(pelo === PELOS[4] ? '#6B6B6B' : pelo, 1)} strokeWidth="1.6" fill="none" strokeLinecap="round" />
        <path d="M43 56 Q50 62.5 57 56" stroke="#7E2C18" strokeWidth="2.2" fill="none" strokeLinecap="round" />

        {/* Cabello de adelante */}
        {!chullo && p === 'corto' && <path d="M28 46 C26 26 38 18 50 18 C63 18 75 26 72 46 C69 36 61 30 50 30 C41 30 33 35 28 46 Z" fill={pelo} />}
        {!chullo && (p === 'largo' || p === 'trenzas') && (
          <path d="M27 52 C24 27 37 17 50 17 C63 17 76 27 73 52 L70 52 C69 38 61 29 50 29 C39 29 31 38 30 52 Z" fill={pelo} />
        )}
        {!chullo && p === 'rizado' && (
          <g fill={pelo}>
            {[
              [29, 38, 7], [33, 29, 8], [41, 23, 8], [50, 21, 8.5], [59, 23, 8], [67, 29, 8], [71, 38, 7], [36, 34, 6], [64, 34, 6],
            ].map(([x, y, r], i) => (
              <circle key={i} cx={x} cy={y} r={r} />
            ))}
          </g>
        )}
        {!chullo && p === 'mono' && <path d="M29 42 C29 27 39 21 50 21 C61 21 71 27 71 42 C66 34 59 30 50 30 C41 30 34 34 29 42 Z" fill={pelo} />}
        {!chullo && p === 'rapado' && (
          <path d="M30 40 C31 27 40 22 50 22 C60 22 69 27 70 40 C64 33 57 30 50 30 C43 30 36 33 30 40 Z" fill={pelo} opacity="0.75" />
        )}

        {/* Accesorios */}
        {chullo && (
          <g>
            <path d="M26 44 C26 22 37 13 50 13 C63 13 74 22 74 44 Z" fill="#A63D24" />
            <path d="M26 44 L23 63 L31 52 Z M74 44 L77 63 L69 52 Z" fill="#A63D24" />
            <rect x="26" y="34" width="48" height="7" fill="#E3A23B" />
            <path d="M28 41 L31 37 L34 41 L37 37 L40 41 L43 37 L46 41 L49 37 L52 41 L55 37 L58 41 L61 37 L64 41 L67 37 L70 41 L72 38" stroke="#3B2418" strokeWidth="1.4" fill="none" />
            <path d="M32 26 h4 v4 h-4z M48 22 h4 v4 h-4z M64 26 h4 v4 h-4z" fill="#FBEBC9" />
            <circle cx="50" cy="11" r="5.5" fill="#E3A23B" />
            <path d="M23 63 v8 M77 63 v8" stroke="#E3A23B" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        )}
        {cfg.accesorio === 'lentes' && (
          <g fill="rgba(255,255,255,0.18)" stroke="#2A1A12" strokeWidth="2">
            <circle cx="42" cy="47.5" r="6.5" />
            <circle cx="58" cy="47.5" r="6.5" />
            <path d="M48.5 47 h3 M35.5 46 l-6 -1.5 M64.5 46 l6 -1.5" fill="none" />
          </g>
        )}
        {cfg.accesorio === 'flor' && (
          <g transform="translate(69 27) rotate(25)">
            <path d="M0 0 L-5 -14 Q0 -18 5 -14 Z" fill="#D7263D" />
            <ellipse cx="-6" cy="-15" rx="4" ry="2.6" fill="#E8435A" transform="rotate(-30 -6 -15)" />
            <ellipse cx="0" cy="-17" rx="4" ry="2.6" fill="#F05A6E" />
            <ellipse cx="6" cy="-15" rx="4" ry="2.6" fill="#E8435A" transform="rotate(30 6 -15)" />
            <path d="M0 0 L0 6" stroke="#3E7B3A" strokeWidth="2" />
            <ellipse cx="3" cy="4" rx="3" ry="1.5" fill="#4E9A48" transform="rotate(-30 3 4)" />
          </g>
        )}
      </g>
      {cfg.marco && (
        <g>
          <circle cx="50" cy="50" r="47.5" fill="none" stroke="#A63D24" strokeWidth="5" />
          <circle cx="50" cy="50" r="47.5" fill="none" stroke="#E3A23B" strokeWidth="5" strokeDasharray="5 5" />
        </g>
      )}
    </svg>
  );
}
