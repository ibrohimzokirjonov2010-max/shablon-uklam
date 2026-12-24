"use client";

import { useId, useSyncExternalStore } from "react";

const PHONE = "(max-width: 767px)";
/** True on a phone: charts then draw at the phone's own width, so their letters stay readable. */
function usePhone() {
  return useSyncExternalStore((change) => { const list = window.matchMedia(PHONE); list.addEventListener("change", change); return () => list.removeEventListener("change", change); }, () => window.matchMedia(PHONE).matches, () => false);
}

type Point = { label: string; value: number };

function smooth(points: [number, number][]) {
  return points
    .map(([x, y], index) => {
      if (index === 0) return `M${x},${y}`;
      const [px, py] = points[index - 1];
      const mx = (px + x) / 2;
      return `C${mx},${py} ${mx},${y} ${x},${y}`;
    })
    .join(" ");
}

export function Sparkline({ values, color = "#0060FF", className = "h-8 w-20" }: { values: number[]; color?: string; className?: string }) {
  const id = useId();
  const max = Math.max(...values);
  const min = Math.min(...values);
  const pts = values.map(
    (value, index) => [2 + (index * 96) / (values.length - 1), 34 - ((value - min) / (max - min || 1)) * 28] as [number, number],
  );
  const path = smooth(pts);
  return (
    <svg viewBox="0 0 100 40" className={className} preserveAspectRatio="none" aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.25" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${path} L98,40 L2,40 Z`} fill={`url(#${id})`} />
      <path d={path} fill="none" stroke={color} strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinecap="round" />
    </svg>
  );
}

/** Line with a soft area, horizontal grid, both axes and one highlighted point. */
export function AreaChart({
  data,
  ticks,
  format = (value) => String(value),
  color = "#0060FF",
  width: wide = 640,
  height: tall = 200,
  active,
  tip,
  labelEvery = 1,
  compare,
  more = [],
  dots,
  pill,
  font: letters = 11,
  bars,
}: {
  data: Point[];
  ticks: number[];
  format?: (value: number) => string;
  color?: string;
  width?: number;
  height?: number;
  active?: number;
  tip?: { title: string; text: string; lines?: [string, string][] };
  labelEvery?: number;
  compare?: number[];
  more?: { values: number[]; color: string }[];
  dots?: boolean;
  /** Text on a coloured label over the highlighted point. */
  pill?: string;
  /** Size of the axis letters. */
  font?: number;
  /** Pale columns behind the line, with their own axis on the right. */
  bars?: number[];
}) {
  const id = useId();
  const phone = usePhone();
  const width = phone ? Math.min(wide, 430) : wide;
  const height = phone ? Math.max(tall, 220) : tall;
  const font = phone ? Math.max(letters, 13) : letters;
  const left = Math.max(...ticks.map((tick) => format(tick).length)) * 6.2 * (font / 11) + 12;
  const top = 10;
  const bottom = height - 13 - font;
  const side = bars ? 34 : 0;
  const most = Math.max(5, Math.ceil(Math.max(0, ...(bars ?? [])) / 5) * 5);
  const low = ticks[0];
  const high = ticks[ticks.length - 1];
  const x = (index: number) => left + 6 + (index * (width - left - 26 - side)) / (data.length - 1);
  const y = (value: number) => bottom - ((value - low) / (high - low)) * (bottom - top);
  const pts = data.map((point, index) => [x(index), y(point.value)] as [number, number]);
  const path = smooth(pts);
  const lines = tip?.lines;
  const tipW = tip ? (lines ? Math.max(...lines.map(([, text]) => text.length * 6.5 + 22), 90) + 16 : Math.max(tip.title.length * 6.6, tip.text.length * 7.1) + 24) : 0;
  const tipH = lines ? 26 + lines.length * 18 : 44;
  const ax = active === undefined ? 0 : x(active);
  const ay = active === undefined ? 0 : y(data[active].value);
  const tx = Math.min(Math.max(ax - tipW / 2, left), width - tipW - 4);
  const ty = Math.max(lines ? -66 : -40, ay - tipH - 13);
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={`block h-auto w-full overflow-visible ${font > 11 ? `max-md:[&_.axis]:text-[15.5px] ${tip ? "max-md:mt-[38px]" : ""}` : ""}`} role="img">
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.22" />
          <stop offset="1" stopColor={color} stopOpacity="0.02" />
        </linearGradient>
      </defs>
      {ticks.map((tick) => (
        <g key={tick}>
          <line x1={left} x2={width - 8 - side} y1={y(tick)} y2={y(tick)} stroke="#e6ecf6" />
          <text className="axis" x={left - 8} y={y(tick) + 3.5} fontSize={font} textAnchor="end" fill="#3f4363">{format(tick)}</text>
        </g>
      ))}
      {data.map((point, index) =>
        index % labelEvery === 0 ? (
          <text key={index} className={`axis${data.length / labelEvery > 6 && (index / labelEvery) % 2 ? " max-md:hidden" : ""}`} x={x(index)} y={height - 6} fontSize={font} textAnchor="middle" fill="#3f4363">{point.label}</text>
        ) : null,
      )}
      <path d={`${path} L${x(data.length - 1)},${low < 0 ? y(0) : bottom} L${x(0)},${low < 0 ? y(0) : bottom} Z`} fill={`url(#${id})`} />
      {bars?.map((value, index) => value ? <rect key={index} x={x(index) - ((width - left - 26 - side) / data.length) * 0.32} y={bottom - (value / most) * (bottom - top) * 0.62} width={((width - left - 26 - side) / data.length) * 0.64} height={(value / most) * (bottom - top) * 0.62} rx="2" fill="#fff" opacity="0.62" /> : null)}
      {bars ? [0, 1, 2, 3, 4, 5].map((step) => <text key={step} x={width - side} y={bottom - (step / 5) * (bottom - top) * 0.62 + 4} fontSize={font} fill="#3f4363">{(most / 5) * step}</text>) : null}
      {compare ? (
        <path d={smooth(compare.map((value, index) => [x(index), y(value)]))} fill="none" stroke="#9db4e8" strokeWidth="2" strokeDasharray="5 5" />
      ) : null}
      {more.map((line) => <path key={line.color} d={smooth(line.values.map((value, index) => [x(index), y(value)]))} fill="none" stroke={line.color} strokeWidth="2" strokeLinecap="round" />)}
      <path d={path} fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
      {dots ? pts.map(([px, py], index) => <circle key={index} cx={px} cy={py} r="3.4" fill={color} stroke="#fff" strokeWidth="1.4" />) : null}
      {active !== undefined ? (
        <g>
          <line x1={ax} x2={ax} y1={ay} y2={bottom} stroke={color} strokeDasharray="3 3" />
          <circle cx={ax} cy={ay} r="6" fill={color} stroke="#fff" strokeWidth="2.5" />
        </g>
      ) : null}
      {pill && active !== undefined ? (() => {
        const wide = pill.length * 7.1 + 18;
        const px = Math.min(Math.max(ax - wide + 14, left), width - wide - 2);
        const near = active ? y(data[active - 1].value) : ay;
        const py = Math.max(-14, Math.min(ay - 40, px < x(active - 1) ? near - 36 : ay));
        return <g><path d={`M${ax - 12},${py + 26} L${ax - 1},${ay - 7} L${ax - 2},${py + 24} Z`} fill={color} /><rect x={px} y={py} width={wide} height="28" rx="6" fill={color} /><text x={px + wide / 2} y={py + 18.5} fontSize="13" fontWeight="700" textAnchor="middle" fill="#fff">{pill}</text></g>;
      })() : null}
      {tip ? (
        <g style={{ filter: "drop-shadow(0 4px 10px rgba(22,45,106,.16))" }}>
          <rect x={tx} y={ty} width={tipW} height={tipH} rx="8" fill="#fff" />
          <text x={tx + 12} y={ty + 18} fontSize="12" fill="#1b1c38">{tip.title}</text>
          {lines ? lines.map(([tone, text], index) => <g key={text}><circle cx={tx + 15} cy={ty + 32 + index * 18} r="4" fill={tone} /><text x={tx + 25} y={ty + 36 + index * 18} fontSize="12" fontWeight="600" fill="#0b1233">{text}</text></g>) : <text x={tx + 12} y={ty + 35} fontSize="13" fontWeight="700" fill="#0b1233">{tip.text}</text>}
        </g>
      ) : null}
    </svg>
  );
}

export type Slice = { label: string; value: number; color: string };

export function Donut({
  slices,
  size = 150,
  thickness = 22,
  children,
}: {
  slices: Slice[];
  size?: number;
  thickness?: number;
  children?: React.ReactNode;
}) {
  const total = slices.reduce((sum, slice) => sum + slice.value, 0);
  const r = (size - thickness) / 2;
  const c = 2 * Math.PI * r;
  const offsets = slices.map((_, index) => slices.slice(0, index).reduce((sum, slice) => sum + slice.value, 0) / total);
  return (
    <span className="relative inline-grid shrink-0 place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden>
        {slices.map((slice, index) => (
          <circle
            key={slice.label}
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={slice.color}
            strokeWidth={thickness}
            strokeDasharray={`${Math.max(0, (slice.value / total) * c - 2)} ${c}`}
            strokeDashoffset={-offsets[index] * c}
          />
        ))}
      </svg>
      <span className="absolute inset-0 grid place-items-center text-center">{children}</span>
    </span>
  );
}

/** Stacked columns with a left axis and an optional line on top. */
export function StackedBars({
  data,
  ticks,
  colors,
  format = (value) => String(value),
  width = 640,
  height = 210,
  labelEvery = 1,
  line,
  gap = 0.38,
  valueLabel,
}: {
  data: { label: string; values: number[] }[];
  ticks: number[];
  colors: string[];
  format?: (value: number) => string;
  width?: number;
  height?: number;
  labelEvery?: number;
  line?: number[];
  gap?: number;
  valueLabel?: (index: number) => string;
}) {
  const left = Math.max(...ticks.map((tick) => format(tick).length)) * 6.2 + 12;
  const top = valueLabel ? 22 : 10;
  const bottom = height - 24;
  const high = ticks[ticks.length - 1];
  const band = (width - left - 8) / data.length;
  const w = band * (1 - gap);
  const y = (value: number) => bottom - (value / high) * (bottom - top);
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="block h-auto w-full" role="img">
      {ticks.map((tick) => (
        <g key={tick}>
          <line x1={left} x2={width - 8} y1={y(tick)} y2={y(tick)} stroke="#e6ecf6" />
          <text x={left - 8} y={y(tick) + 3.5} fontSize="11" textAnchor="end" fill="#5d6a89">{format(tick)}</text>
        </g>
      ))}
      {data.map((bar, index) => {
        const bx = left + band * index + (band - w) / 2;
        const sum = bar.values.reduce((acc, item) => acc + item, 0);
        return (
          <g key={index}>
            {bar.values.map((value, part) => {
              const base = bar.values.slice(0, part).reduce((acc, item) => acc + item, 0);
              return (
                <rect
                  key={part}
                  x={bx}
                  width={w}
                  y={y(base + value)}
                  height={Math.max(0, y(base) - y(base + value))}
                  rx={part === bar.values.length - 1 ? 3 : 0}
                  fill={colors[part]}
                />
              );
            })}
            {valueLabel ? <text x={bx + w / 2} y={y(sum) - 8} fontSize="11" fontWeight="600" textAnchor="middle" fill="#0b1233">{valueLabel(index)}</text> : null}
            {index % labelEvery === 0 ? <text x={bx + w / 2} y={height - 6} fontSize="11" textAnchor="middle" fill="#5d6a89">{bar.label}</text> : null}
          </g>
        );
      })}
      {line ? (
        <>
          <path d={smooth(line.map((value, index) => [left + band * (index + 0.5), y(value)]))} fill="none" stroke="#0b3fb8" strokeWidth="2.2" />
          {line.map((value, index) => <circle key={index} cx={left + band * (index + 0.5)} cy={y(value)} r="3.6" fill="#0b3fb8" stroke="#fff" strokeWidth="1.5" />)}
        </>
      ) : null}
    </svg>
  );
}
