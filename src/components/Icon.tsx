// Íconos de trazo (24x24). Todos decorativos salvo que se indique un label.
const PATHS: Record<string, string> = {
  home: 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  book: 'M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2z M4 20a2 2 0 0 0 2 1h13',
  flag: 'M5 21V4 M5 4h12l-2.5 4 2.5 4H5',
  chat: 'M4 5h16v11H9l-5 4z',
  chart: 'M4 20V10 M10 20V4 M16 20v-8 M2 20h20',
  flame: 'M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3 0-6 1-8.5z',
  check: 'M5 12l4 4 10-10',
  plus: 'M12 5v14 M5 12h14',
  star: 'M12 3l2.8 5.8 6.2.8-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.8z',
  eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0',
  heart: 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z',
  shield: 'M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z M9 12l2 2 4-4',
  back: 'M15 5l-7 7 7 7',
  next: 'M9 5l7 7-7 7',
  send: 'M4 12l16-8-6 16-3-7z',
  gear: 'M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6 M12 2v3 M12 19v3 M2 12h3 M19 12h3 M4.9 4.9l2.1 2.1 M17 17l2.1 2.1 M4.9 19.1L7 17 M17 7l2.1-2.1',
  download: 'M12 4v11 M7 10l5 5 5-5 M4 20h16',
  trash: 'M4 7h16 M9 7V4h6v3 M6 7l1 13h10l1-13',
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',
  info: 'M12 8v.01 M12 11v6 M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18',
  clock: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18 M12 7v5l3 2',
  lock: 'M5 11h14v10H5z M8 11V7a4 4 0 0 1 8 0v4',
  list: 'M9 6h11 M9 12h11 M9 18h11 M4 6h.01 M4 12h.01 M4 18h.01',
  bot: 'M4 8h16v11H4z M12 8V5 M9 13v1 M15 13v1 M12 3a1 1 0 1 0 0 2',
  trophy: 'M8 4h8v6a4 4 0 0 1-8 0z M8 6H4a3 3 0 0 0 4 4 M16 6h4a3 3 0 0 1-4 4 M12 14v4 M8 21h8',
  calendar: 'M3 5h18v16H3z M3 10h18 M8 3v4 M16 3v4',
  edit: 'M4 20h4L19 9l-4-4L4 16z',
  x: 'M6 6l12 12 M18 6L6 18',
  dado: 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z M8.5 8.5h.01 M15.5 8.5h.01 M12 12h.01 M8.5 15.5h.01 M15.5 15.5h.01',
  mic: 'M9 3h6v11H9z M5 11a7 7 0 0 0 14 0 M12 18v3 M8 21h8',
  volumen: 'M4 9v6h4l5 4V5L8 9z M16 9a4 4 0 0 1 0 6 M18.5 6.5a8 8 0 0 1 0 11',
  silencio: 'M4 9v6h4l5 4V5L8 9z M17 9l5 6 M22 9l-5 6',
  globo: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18 M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18',
  luna: 'M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z',
  mapa: 'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z M9 3v15 M15 6v15',
  sol: 'M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8 M12 2v2 M12 20v2 M2 12h2 M20 12h2 M4.9 4.9l1.4 1.4 M17.7 17.7l1.4 1.4 M4.9 19.1l1.4-1.4 M17.7 6.3l1.4-1.4',
  gift: 'M3 9h18v4H3z M5 13h14v8H5z M12 9v12 M12 9c-2-4-6-4-6-1.5S10 9 12 9c2 0 6 1 6-1.5S14 5 12 9',
};

export type IconName = keyof typeof PATHS;

export function Icon({
  name,
  size = 20,
  stroke = 2,
  className,
  fill = 'none',
}: {
  name: IconName | string;
  size?: number;
  stroke?: number;
  className?: string;
  fill?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill}
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d={PATHS[name] ?? ''} />
    </svg>
  );
}

/** Ícono escalonado Wari (marca de la app). */
export function Escalonado({ size = 22, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg aria-hidden="true" width={size} height={(size * 10) / 14} viewBox="0 0 14 10" fill={color}>
      <path d="M0 10 V7 H3 V4 H5 V1 H9 V4 H11 V7 H14 V10 Z" />
    </svg>
  );
}

/** Franja con patrón escalonado Wari. */
export function FranjaWari({ id, alto = 12 }: { id: string; alto?: number }) {
  return (
    <svg aria-hidden="true" width="100%" height={alto} style={{ display: 'block' }}>
      <defs>
        <pattern id={id} width={alto * 2} height={alto} patternUnits="userSpaceOnUse">
          <rect width={alto * 2} height={alto} fill="#A63D24" />
          <path
            d={`M0 ${alto} V${alto * 0.75} H${alto * 0.25} V${alto * 0.5} H${alto * 0.5} V${alto * 0.25} H${alto * 0.75} V0 H${alto * 1.25} V${alto * 0.25} H${alto * 1.5} V${alto * 0.5} H${alto * 1.75} V${alto * 0.75} H${alto * 2} V${alto} Z`}
            fill="#E3A23B"
          />
          <rect x={alto * 0.875} y={alto * 0.45} width={alto * 0.25} height={alto * 0.25} fill="#3B2418" />
        </pattern>
      </defs>
      <rect width="100%" height={alto} fill={`url(#${id})`} />
    </svg>
  );
}

/** Sol andino sonriente (ojos cuadrados). */
export function Sol({ size = 90 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 120 120">
      <g stroke="#E3A23B" strokeWidth="7" strokeLinecap="round">
        <path d="M60 4 V18 M60 102 V116 M4 60 H18 M102 60 H116 M20 20 L30 30 M90 90 L100 100 M100 20 L90 30 M30 90 L20 100" />
      </g>
      <circle cx="60" cy="60" r="34" fill="#E3A23B" />
      <rect x="46" y="49" width="8" height="8" fill="#3B2418" />
      <rect x="66" y="49" width="8" height="8" fill="#3B2418" />
      <path d="M44 67 h7 v6 h18 v-6 h7" stroke="#3B2418" strokeWidth="4" fill="none" />
    </svg>
  );
}

/** Caritas de ánimo 1..5 */
export function Carita({ valor, size = 30 }: { valor: number; size?: number }) {
  const bocas: Record<number, string> = {
    1: 'M8 17 q4 -4 8 0',
    2: 'M8 16.5 q4 -2 8 0',
    3: 'M8 16 h8',
    4: 'M8 15 q4 2.5 8 0',
    5: 'M7.5 14 q4.5 4.5 9 0',
  };
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <circle cx="12" cy="12" r="9.5" />
      <rect x="8" y="8.5" width="2" height="2" fill="currentColor" stroke="none" />
      <rect x="14" y="8.5" width="2" height="2" fill="currentColor" stroke="none" />
      <path d={bocas[valor]} />
    </svg>
  );
}
