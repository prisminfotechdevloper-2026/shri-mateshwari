export default function MandalaWatermark({
  className = "",
  stroke = "#D4AF37",
}: {
  className?: string;
  stroke?: string;
}) {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="120" cy="120" r="110" stroke={stroke} strokeWidth="0.8" />
      <circle
        cx="120"
        cy="120"
        r="92"
        stroke={stroke}
        strokeWidth="0.7"
        strokeDasharray="4 5"
      />
      <circle cx="120" cy="120" r="68" stroke={stroke} strokeWidth="0.8" />
      <circle cx="120" cy="120" r="42" stroke={stroke} strokeWidth="0.7" />
      <circle cx="120" cy="120" r="16" stroke={stroke} strokeWidth="0.9" />
      {Array.from({ length: 12 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 30} 120 120)`}>
          <path
            d="M120 10 C134 38, 134 52, 120 76 C106 52, 106 38, 120 10 Z"
            stroke={stroke}
            strokeWidth="0.75"
          />
          <path
            d="M120 48 C128 60, 128 70, 120 82 C112 70, 112 60, 120 48 Z"
            stroke={stroke}
            strokeWidth="0.6"
          />
          <circle cx="120" cy="24" r="2" fill={stroke} />
        </g>
      ))}
    </svg>
  );
}
