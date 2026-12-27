import type { ReactNode } from "react";

/** The pavement line that every shop stands on. */
export const GROUND = 360;
const PLUM = "#3a1637";

export type Display = "bread" | "bike" | "flowers" | "cups" | "ledgers";

export type ShopProps = {
  name: string;
  x: number;
  width: number;
  height: number;
  wall: string;
  awning: string;
  display: Display;
  /** Seconds before the awning rolls down. */
  delay?: number;
  openSign?: boolean;
  /** Lettering size on the sign, for longer names. */
  signSize?: number;
};

const three = (draw: (i: number) => ReactNode) => [0, 1, 2].map((i) => <g key={i}>{draw(i)}</g>);

/** Window displays, drawn from the window's bottom left corner. */
const displays: Record<Display, ReactNode> = {
  bread: three((i) => (
    <>
      <ellipse cx={26 + i * 36} cy={-16} rx={15} ry={10} fill="#d9883f" />
      <path d={`M${18 + i * 36} -20l6 7m4-9l6 7`} stroke="#fff3df" strokeWidth={2} />
    </>
  )),
  bike: (
    <path
      d="M14-26a20 20 0 1 0 40 0a20 20 0 1 0-40 0M80-26a20 20 0 1 0 40 0a20 20 0 1 0-40 0M34-26l20-34h36l10 34M54-60l16 34H34M70-26l20-34M46-68h16M90-60l-3-12h12"
      fill="none"
      stroke={PLUM}
      strokeWidth={5}
    />
  ),
  flowers: three((i) => (
    <>
      <path d={`M${26 + i * 36} -20v-32`} stroke="#1f7a72" strokeWidth={4} />
      <circle cx={26 + i * 36} cy={-56} r={11} fill={["#e9503f", "#ffffff", "#f6b9c6"][i]} />
      <circle cx={26 + i * 36} cy={-56} r={4} fill="#ffd35c" />
      <path d={`M${15 + i * 36} -22h22l-4 20h-14z`} fill="#8d4a6b" />
    </>
  )),
  cups: three((i) => (
    <>
      <path d={`M${12 + i * 46} -32h26v16a12 12 0 0 1-12 12h-2a12 12 0 0 1-12-12z`} fill="#ffffff" />
      <path d={`M${38 + i * 46} -28h5a6 6 0 0 1 0 13h-5`} fill="none" stroke="#ffffff" strokeWidth={4} />
    </>
  )),
  ledgers: (
    <>
      {["#e9503f", "#1f7a72", "#ffd35c", "#8d4a6b"].map((color, i) => (
        <g key={color}>
          <rect x={16 + i * 19} y={-62} width={17} height={60} rx={2} fill={color} />
          <rect x={20 + i * 19} y={-52} width={9} height={14} fill="#ffffff" />
        </g>
      ))}
      <path d="M104-2v-58h44v58z" fill="#ffffff" stroke={PLUM} strokeWidth={3} />
      <path d="M114-12v-12m12 12v-22m12 22v-34" stroke={PLUM} strokeWidth={6} />
    </>
  ),
};

export function Shop({ name, x, width, height, wall, awning, display, delay = 0, openSign, signSize = 22 }: ShopProps) {
  const top = GROUND - height;
  const windowTop = top + 168;
  const windowHeight = GROUND - 28 - windowTop;
  const windowWidth = width - 110;
  const door = width - 74;
  const stripe = width / 6;

  return (
    <g transform={`translate(${x} 0)`}>
      <rect y={top} width={width} height={height} fill={wall} />
      <rect x={-6} y={top - 12} width={width + 12} height={14} fill={PLUM} />
      <rect x={18} y={top + 22} width={width - 36} height={46} rx={4} fill={PLUM} />
      <text x={width / 2} y={top + 53} textAnchor="middle" fontSize={signSize} fontWeight={700} fill="#ffffff">
        {name}
      </text>

      <rect x={18} y={windowTop} width={windowWidth} height={windowHeight} fill="#9fdcd6" />
      <path d={`M18 ${windowTop}h50l-50 60z`} fill="#c9eeea" />
      <g transform={`translate(18 ${windowTop + windowHeight})`}>{displays[display]}</g>
      <rect
        x={18}
        y={windowTop}
        width={windowWidth}
        height={windowHeight}
        fill="none"
        stroke={PLUM}
        strokeWidth={5}
      />

      <rect x={door} y={windowTop} width={54} height={GROUND - windowTop} fill={PLUM} />
      <rect x={door + 9} y={windowTop + 12} width={36} height={windowHeight - 26} fill="#ffd35c" />
      <circle cx={door + 45} cy={windowTop + windowHeight - 2} r={4} fill="#ffd35c" />
      {openSign && (
        <>
          <path d={`M${door + 16} ${windowTop + 34}l11-12 11 12`} fill="none" stroke={PLUM} strokeWidth={2} />
          <rect x={door + 4} y={windowTop + 34} width={46} height={24} rx={3} fill="#ffffff" stroke={PLUM} strokeWidth={2} />
          <text x={door + 27} y={windowTop + 51} textAnchor="middle" fontSize={15} fontWeight={700} fill={PLUM}>
            Open
          </text>
        </>
      )}

      <g className="awning" style={{ animationDelay: `${delay}s` }}>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const d = `M${i * stripe} ${top + 92}h${stripe}v34a${stripe / 2} ${stripe / 2} 0 0 1-${stripe} 0z`;
          return (
            <g key={i}>
              <path d={d} fill={PLUM} opacity={0.18} transform="translate(0 6)" />
              <path d={d} fill={i % 2 ? "#ffffff" : awning} />
            </g>
          );
        })}
      </g>
    </g>
  );
}
