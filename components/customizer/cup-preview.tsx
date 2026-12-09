'use client'

import { useId } from 'react'
import {
  CUP_COLORS,
  FONTS,
  SIZES,
  TEXT_COLORS,
  type DrinkConfig,
  type TextPositionId,
  type ToppingId,
} from '@/lib/customizer'
import { resolveDrink } from '@/lib/pricing'

const RIM_Y = 132
const BASE_Y = 442
const HALF_TOP = 98
const HALF_BOTTOM = 66
const CX = 160
const SURFACE_Y = 166

const halfWidthAt = (y: number) => HALF_TOP - ((y - RIM_Y) * (HALF_TOP - HALF_BOTTOM)) / (BASE_Y - RIM_Y)

const TEXT_Y: Record<TextPositionId, number> = { top: 218, middle: 304, bottom: 392 }

const SURFACE_SPOTS = [
  { x: 102, y: 174 },
  { x: 132, y: 181 },
  { x: 160, y: 172 },
  { x: 190, y: 180 },
  { x: 218, y: 173 },
  { x: 116, y: 192 },
  { x: 204, y: 193 },
  { x: 146, y: 196 },
  { x: 176, y: 194 },
]

const CREAM_SPOTS = [
  { x: 108, y: 124 },
  { x: 138, y: 106 },
  { x: 160, y: 82 },
  { x: 184, y: 100 },
  { x: 214, y: 123 },
  { x: 126, y: 128 },
  { x: 196, y: 129 },
  { x: 150, y: 118 },
  { x: 172, y: 114 },
]

const TOPPING_OFFSET: Record<ToppingId, number> = {
  whipped: 0,
  pearls: 0,
  strawberries: 0,
  sprinkles: 1,
  chips: 3,
  marshmallows: 5,
  cookie: 2,
  caramel: 0,
}

const SPRINKLE_COLORS = ['#f08aa4', '#b6a5e6', '#8fcfa9', '#f6cf6b', '#8ec0e8']

function pick(spots: { x: number; y: number }[], offset: number, count: number) {
  return Array.from({ length: count }, (_, i) => spots[(i * 2 + offset) % spots.length])
}

function splitLines(text: string) {
  const trimmed = text.trim()
  if (trimmed.length <= 12 || !trimmed.includes(' ')) return [trimmed]
  const middle = trimmed.length / 2
  let best = -1
  for (let i = 0; i < trimmed.length; i++) {
    if (trimmed[i] === ' ' && (best === -1 || Math.abs(i - middle) < Math.abs(best - middle))) best = i
  }
  return [trimmed.slice(0, best), trimmed.slice(best + 1)]
}

function liquidStops(layers: string[]) {
  const top = [...layers].reverse()
  const band = 100 / top.length
  return top.flatMap((color, i) => [
    { offset: `${Math.max(0, i * band + (i === 0 ? 0 : 5))}%`, color },
    { offset: `${Math.min(100, (i + 1) * band - 5)}%`, color },
  ])
}

export function CupPreview({ config, compact = false }: { config: DrinkConfig; compact?: boolean }) {
  const uid = useId().replace(/:/g, '')
  const cup = CUP_COLORS[config.cupColor]
  const size = SIZES[config.size]
  const drink = resolveDrink(config)
  const font = FONTS[config.font]
  const textColor = TEXT_COLORS[config.textColor]
  const has = (id: ToppingId) => config.toppings.includes(id)
  const dome = has('whipped')
  const spots = dome ? CREAM_SPOTS : SURFACE_SPOTS

  const lines = config.text.trim() ? splitLines(config.text) : []
  const textY = TEXT_Y[config.textPosition]
  const longest = Math.max(1, ...lines.map((l) => l.length))
  const available = halfWidthAt(textY) * 2 - 34
  const fontSize = Math.min(config.textSize, available / (longest * 0.5))
  const lineGap = fontSize * 1.05

  const cupPath = `M${CX - HALF_TOP} ${RIM_Y} L${CX + HALF_TOP} ${RIM_Y} L${CX + HALF_BOTTOM} ${BASE_Y - 6} Q${CX + HALF_BOTTOM - 1} ${BASE_Y} ${CX + HALF_BOTTOM - 8} ${BASE_Y} L${CX - HALF_BOTTOM + 8} ${BASE_Y} Q${CX - HALF_BOTTOM + 1} ${BASE_Y} ${CX - HALF_BOTTOM} ${BASE_Y - 6} Z`
  const sleeveTop = 262
  const sleeveBottom = 344
  const sleevePath = `M${CX - halfWidthAt(sleeveTop)} ${sleeveTop} L${CX + halfWidthAt(sleeveTop)} ${sleeveTop} L${CX + halfWidthAt(sleeveBottom)} ${sleeveBottom} L${CX - halfWidthAt(sleeveBottom)} ${sleeveBottom} Z`

  const transition = { transition: 'fill 0.5s ease, stop-color 0.5s ease, opacity 0.4s ease' }

  return (
    <svg
      viewBox="0 0 320 480"
      role="img"
      aria-label={`${size.label} ${drink.label} in a ${cup.label.toLowerCase()} cup${config.toppings.length ? ` with ${config.toppings.length} toppings` : ''}${lines.length ? `, lettered "${config.text.trim()}"` : ''}`}
      className="h-full w-full overflow-visible"
    >
      <defs>
        <clipPath id={`cup-${uid}`}>
          <path d={cupPath} />
        </clipPath>
        <linearGradient id={`liquid-${uid}`} x1="0" y1="0" x2="0" y2="1">
          {liquidStops(drink.layers).map((stop, i) => (
            <stop key={i} offset={stop.offset} stopColor={stop.color} style={transition} />
          ))}
        </linearGradient>
        <linearGradient id={`gloss-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="18%" stopColor="#ffffff" stopOpacity="0.08" />
          <stop offset="78%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="92%" stopColor="#ffffff" stopOpacity="0.3" />
        </linearGradient>
        <pattern id={`straw-${uid}`} width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <rect width="12" height="12" fill={cup.deep} style={transition} />
          <rect width="5" height="12" fill="#fffaf5" opacity="0.8" />
        </pattern>
      </defs>

      <ellipse cx={CX} cy={462} rx={compact ? 70 : 90} ry={10} fill="#4b3434" opacity="0.08" />

      <g
        style={{ transition: 'transform 0.5s cubic-bezier(0.22,1,0.36,1)' }}
        transform={`translate(${CX} ${BASE_Y + 8}) scale(${size.scale}) translate(${-CX} ${-(BASE_Y + 8)})`}
      >
        {/* Straw sits behind the front wall */}
        <g transform="rotate(14 200 260)">
          <rect x={194} y={dome ? 8 : 40} width={15} height={dome ? 380 : 348} rx={6} fill={`url(#straw-${uid})`} />
        </g>

        <g clipPath={`url(#cup-${uid})`}>
          <rect x={0} y={0} width={320} height={480} fill="#fffaf5" opacity="0.5" />
          <path
            className="liquid-wave"
            d={`M30 ${SURFACE_Y} Q70 ${SURFACE_Y - 9} 110 ${SURFACE_Y} T190 ${SURFACE_Y} T270 ${SURFACE_Y} T350 ${SURFACE_Y} L350 470 L30 470 Z`}
            fill={`url(#liquid-${uid})`}
          />

          {has('caramel') && (
            <g stroke="#d1923f" strokeWidth={6} fill="none" strokeLinecap="round" opacity="0.85">
              <path d="M66 140 q10 40 2 80 q-6 30 6 70" />
              <path d="M254 140 q-10 36 -2 72 q6 34 -8 66" />
              <path d="M110 150 q6 26 -2 48" />
            </g>
          )}

          {[
            { x: 104, y: 210, r: -10 },
            { x: 178, y: 232, r: 12 },
            { x: 136, y: 262, r: 4 },
          ].map((ice, i) => (
            <rect
              key={i}
              x={ice.x}
              y={ice.y}
              width={34}
              height={30}
              rx={7}
              transform={`rotate(${ice.r} ${ice.x + 17} ${ice.y + 15})`}
              fill="#ffffff"
              opacity="0.28"
              stroke="#ffffff"
              strokeOpacity="0.6"
              strokeWidth={1.5}
            />
          ))}

          {has('strawberries') &&
            [
              { x: 92, y: 248, r: -20 },
              { x: 214, y: 316, r: 18 },
              { x: 116, y: 372, r: -6 },
            ].map((s, i) => <StrawberrySlice key={i} x={s.x} y={s.y} rotate={s.r} scale={1.15} />)}

          {has('chips') &&
            [
              { x: 140, y: 262 },
              { x: 188, y: 246 },
              { x: 164, y: 310 },
              { x: 120, y: 330 },
            ].map((c, i) => <ChocolateChip key={i} x={c.x} y={c.y} />)}

          {has('pearls') &&
            Array.from({ length: 18 }, (_, i) => {
              const row = Math.floor(i / 6)
              const col = i % 6
              const x = 108 + col * 21 + (row % 2) * 10
              const y = 432 - row * 17
              return (
                <g key={i}>
                  <circle cx={x} cy={y} r={9} fill="#3a241d" />
                  <circle cx={x - 3} cy={y - 3} r={2.5} fill="#ffffff" opacity="0.4" />
                </g>
              )
            })}

          {!dome && <SurfaceToppings has={has} spots={spots} />}

          <path d={sleevePath} fill={cup.fill} opacity="0.95" style={transition} />
          <path d={`M0 ${sleeveTop + 6} H320 M0 ${sleeveBottom - 6} H320`} stroke="#ffffff" strokeWidth={1.5} strokeDasharray="2 5" opacity="0.9" />
          <rect x={0} y={0} width={320} height={480} fill={cup.fill} opacity="0.22" style={transition} />
          <rect x={0} y={0} width={320} height={480} fill={`url(#gloss-${uid})`} />
        </g>

        <path d={cupPath} fill="none" stroke={cup.deep} strokeWidth={2.5} style={{ transition: 'stroke 0.5s ease' }} />

        {lines.length > 0 && (
          <text
            x={CX}
            y={textY - ((lines.length - 1) * lineGap) / 2}
            textAnchor="middle"
            dominantBaseline="middle"
            fill={textColor.value}
            stroke={textColor.outline}
            strokeWidth={Math.max(3, fontSize * 0.16)}
            strokeLinejoin="round"
            style={{
              paintOrder: 'stroke',
              fontFamily: font.family,
              fontWeight: font.weight,
              fontSize,
              transition: 'fill 0.3s ease',
            }}
          >
            {lines.map((line, i) => (
              <tspan key={i} x={CX} dy={i === 0 ? 0 : lineGap}>
                {line}
              </tspan>
            ))}
          </text>
        )}

        {config.textPosition !== 'bottom' && !compact && (
          <text
            x={CX}
            y={420}
            textAnchor="middle"
            fill={cup.deep}
            style={{ fontFamily: 'var(--font-serif)', fontSize: 10, letterSpacing: 2, fontStyle: 'italic' }}
          >
            THE LITTLE WHISK ♡
          </text>
        )}

        {dome ? (
          <g>
            <WhippedCream />
            <SurfaceToppings has={has} spots={spots} onCream />
            <path
              d={`M54 ${RIM_Y + 2} C54 ${RIM_Y - 96} 266 ${RIM_Y - 96} 266 ${RIM_Y + 2} Z`}
              fill="#ffffff"
              opacity="0.16"
              stroke="#e6d8d0"
              strokeWidth={2}
            />
            <path d="M88 82 C108 58 136 50 160 48" stroke="#ffffff" strokeWidth={4} fill="none" strokeLinecap="round" opacity="0.7" />
          </g>
        ) : null}
        <rect x={50} y={RIM_Y - 12} width={220} height={16} rx={8} fill="#ffffff" opacity="0.7" stroke="#e6d8d0" strokeWidth={2} />
        <rect x={56} y={RIM_Y + 2} width={208} height={5} rx={2.5} fill={cup.deep} opacity="0.6" style={transition} />
      </g>
    </svg>
  )
}

function WhippedCream() {
  const blobs = [
    { cy: 124, rx: 96, ry: 16 },
    { cy: 110, rx: 80, ry: 17 },
    { cy: 95, rx: 60, ry: 16 },
    { cy: 80, rx: 38, ry: 14 },
    { cy: 67, rx: 16, ry: 10 },
  ]
  return (
    <g>
      {blobs.map((b, i) => (
        <ellipse key={i} cx={CX} cy={b.cy} rx={b.rx} ry={b.ry} fill="#fffaf3" stroke="#efe0d3" strokeWidth={1.5} />
      ))}
      <path d="M100 118 q30 -8 60 0 M128 102 q20 -6 44 0 M146 86 q10 -4 24 0" stroke="#efe0d3" strokeWidth={1.5} fill="none" />
    </g>
  )
}

function SurfaceToppings({
  has,
  spots,
  onCream = false,
}: {
  has: (id: ToppingId) => boolean
  spots: { x: number; y: number }[]
  onCream?: boolean
}) {
  return (
    <g>
      {has('caramel') && onCream && (
        <path
          d="M78 124 L104 104 L120 126 L140 92 L156 120 L170 76 L182 116 L200 94 L214 124 L240 108"
          stroke="#d1923f"
          strokeWidth={4.5}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {has('cookie') &&
        pick(spots, TOPPING_OFFSET.cookie, 7).map((s, i) => (
          <path
            key={i}
            d={`M${s.x} ${s.y} l6 -3 l4 5 l-3 5 l-7 -1 Z`}
            fill={i % 2 ? '#8a5a3b' : '#b98a5d'}
            transform={`rotate(${i * 40} ${s.x} ${s.y})`}
          />
        ))}
      {has('marshmallows') &&
        pick(spots, TOPPING_OFFSET.marshmallows, 4).map((s, i) => (
          <rect
            key={i}
            x={s.x - 9}
            y={s.y - 8}
            width={18}
            height={15}
            rx={5}
            fill={i % 2 ? '#fde6ec' : '#fffdfa'}
            stroke="#ecd6d6"
            strokeWidth={1.2}
            transform={`rotate(${i * 25 - 20} ${s.x} ${s.y})`}
          />
        ))}
      {has('strawberries') &&
        pick(spots, 4, onCream ? 3 : 2).map((s, i) => (
          <StrawberrySlice key={i} x={s.x} y={s.y - (onCream ? 8 : 0)} rotate={i * 30 - 15} scale={0.85} />
        ))}
      {has('chips') && pick(spots, TOPPING_OFFSET.chips, 5).map((s, i) => <ChocolateChip key={i} x={s.x + 6} y={s.y - 2} />)}
      {has('sprinkles') &&
        Array.from({ length: 16 }, (_, i) => {
          const s = spots[i % spots.length]
          const x = s.x + ((i * 13) % 22) - 11
          const y = s.y + ((i * 7) % 12) - 6
          return (
            <rect
              key={i}
              x={x}
              y={y}
              width={8}
              height={3}
              rx={1.5}
              fill={SPRINKLE_COLORS[i % SPRINKLE_COLORS.length]}
              transform={`rotate(${(i * 47) % 180} ${x + 4} ${y + 1.5})`}
            />
          )
        })}
    </g>
  )
}

function StrawberrySlice({ x, y, rotate, scale }: { x: number; y: number; rotate: number; scale: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <path d="M0 14 C-14 6 -16 -8 -8 -12 C-4 -14 0 -12 0 -10 C0 -12 4 -14 8 -12 C16 -8 14 6 0 14 Z" fill="#e04a63" />
      <path d="M0 9 C-8 4 -9 -5 -4 -7 C-2 -8 0 -6 0 -5 C0 -6 2 -8 4 -7 C9 -5 8 4 0 9 Z" fill="#f59aaa" />
      {[
        [-5, -2],
        [4, -1],
        [0, 4],
        [-2, -6],
        [3, -6],
      ].map(([sx, sy], i) => (
        <ellipse key={i} cx={sx} cy={sy} rx={0.9} ry={1.4} fill="#fff4c9" />
      ))}
    </g>
  )
}

function ChocolateChip({ x, y }: { x: number; y: number }) {
  return <path d={`M${x} ${y - 6} C${x + 5} ${y} ${x + 6} ${y + 5} ${x} ${y + 5} C${x - 6} ${y + 5} ${x - 5} ${y} ${x} ${y - 6} Z`} fill="#4a2c20" />
}
