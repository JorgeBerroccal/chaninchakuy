/** Escalera de 7 escalones; resalta el escalón actual y ubica a la persona encima. */
export function Escalera({ n, ancho = 118 }: { n: number; ancho?: number }) {
  const total = 7;
  const x = (i: number) => i * 16;
  const h = (i: number) => 14 + i * 9;
  const actual = n - 1;
  const px = x(actual) + 7;
  const py = 80 - h(actual);
  return (
    <svg role="img" aria-label={`Vas en el escalón ${n} de ${total}`} width={ancho} height={(ancho * 100) / 118} viewBox="0 -20 118 100">
      {Array.from({ length: total }, (_, i) => (
        <rect key={i} x={x(i)} y={80 - h(i)} width="14" height={h(i)} fill={i < actual ? '#A63D24' : i === actual ? '#E3A23B' : '#EFE4D3'} />
      ))}
      <circle cx={px} cy={py - 18} r="4.5" fill="#3B2418" />
      <path
        d={`M${px} ${py - 13} V${py - 6} M${px} ${py - 11} L${px - 6} ${py - 16} M${px} ${py - 11} L${px + 6} ${py - 16} M${px} ${py - 6} L${px - 3.5} ${py} M${px} ${py - 6} L${px + 3.5} ${py}`}
        stroke="#3B2418"
        strokeWidth="2.6"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}
