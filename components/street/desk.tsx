const PLUM = "#3a1637";

function Palm({ x, y, scale }: { x: number; y: number; scale: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} fill="none" strokeLinecap="round">
      <path d="M0 0q7-44 1-92" stroke="#8d4a6b" strokeWidth={8} />
      <path
        d="M1-92q-17-20-39-4M1-92q-24-4-34 19M1-92q17-20 39-4M1-92q24-4 34 19M1-92q-4-20 6-30"
        stroke={PLUM}
        strokeWidth={8}
      />
    </g>
  );
}

/** An accountant's office, drawn like the shops. */
export function Desk({ label, className }: { label: string; className?: string }) {
  return (
    <svg role="img" aria-label={label} viewBox="0 0 520 400" className={className}>
      <defs>
        <clipPath id="office">
          <rect width={520} height={400} rx={20} />
        </clipPath>
        <clipPath id="view">
          <rect x={150} y={40} width={330} height={190} />
        </clipPath>
      </defs>
      <g clipPath="url(#office)">
        <rect width={520} height={400} fill="#f7a58c" />
        <rect y={318} width={520} height={82} fill="#f6b9c6" />

        <g clipPath="url(#view)">
          <rect x={150} y={40} width={330} height={190} fill="#bfe6f0" />
          <circle cx={262} cy={118} r={34} fill="#ffd35c" />
          <path d="M150 190q70-64 150-22t180-46v110H150z" fill="#9fdcd6" />
          <path d="M150 218q90-46 176-14t154-20v50H150z" fill="#1f7a72" />
          <Palm x={404} y={212} scale={1.05} />
          <Palm x={446} y={222} scale={0.75} />
        </g>
        <path d="M315 40v190" stroke={PLUM} strokeWidth={5} />
        <rect x={150} y={40} width={330} height={190} fill="none" stroke={PLUM} strokeWidth={7} />
        <rect x={138} y={228} width={354} height={12} fill={PLUM} />

        <path d="M62 306v-104l40-46" fill="none" stroke={PLUM} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" />
        <path d="M84 134l44 38q-34 30-60 8z" fill="#e9503f" />
        <rect x={34} y={296} width={58} height={12} rx={4} fill={PLUM} />

        {["#e9503f", "#1f7a72", "#ffd35c", "#8d4a6b"].map((color, i) => (
          <g key={color}>
            <rect x={150 + i * 25} y={222} width={23} height={86} rx={3} fill={color} />
            <rect x={155 + i * 25} y={236} width={13} height={20} fill="#ffffff" />
          </g>
        ))}

        <rect x={276} y={230} width={92} height={78} rx={3} fill="#ffffff" stroke={PLUM} strokeWidth={4} />
        <path d="M294 296v-16m18 16v-28m18 28v-22m18 22v-44" stroke={PLUM} strokeWidth={8} />

        <rect x={392} y={234} width={62} height={74} rx={7} fill={PLUM} />
        <rect x={400} y={242} width={46} height={16} rx={2} fill="#9fdcd6" />
        {[0, 1, 2].map((row) =>
          [0, 1, 2].map((col) => (
            <rect
              key={`${row}${col}`}
              x={400 + col * 17}
              y={265 + row * 13}
              width={12}
              height={9}
              rx={2}
              fill={col === 2 ? "#ffd35c" : "#ffffff"}
            />
          )),
        )}

        <rect y={306} width={520} height={18} fill={PLUM} />
        <rect x={36} y={324} width={150} height={80} fill="#fff1dc" />
        <rect x={84} y={346} width={54} height={9} rx={4} fill={PLUM} />
        <rect x={440} y={324} width={18} height={80} fill={PLUM} />
      </g>
    </svg>
  );
}
