import { useId } from 'react'
import type { Silhouette } from '../data/products'

interface Shape {
  body: string
  glass: string
  wheels: [number, number]
  r: number
  x0: number
  x1: number
}

const SHAPES: Record<Silhouette, Shape> = {
  coupe: {
    body: 'M24 112 C24 98 32 90 54 87 L116 80 C138 60 168 48 210 46 C246 45 276 56 300 74 L352 82 C372 85 380 96 380 110 L376 118 L28 118 Z',
    glass: 'M140 80 C156 64 180 56 210 55 C236 55 258 64 278 76 Z',
    wheels: [100, 308],
    r: 22,
    x0: 24,
    x1: 380,
  },
  wedge: {
    body: 'M20 112 L30 92 L120 84 L178 56 C200 52 232 52 254 58 L330 80 L376 86 C384 92 384 104 382 114 L376 118 L24 118 Z',
    glass: 'M186 62 C206 59 232 59 250 63 L292 80 L156 82 Z',
    wheels: [104, 306],
    r: 22,
    x0: 20,
    x1: 384,
  },
  classic: {
    body: 'M26 110 L28 90 L110 84 L140 58 L254 58 L290 84 L370 88 C378 92 380 102 378 112 L372 118 L30 118 Z',
    glass: 'M148 64 L248 64 L276 84 L124 85 Z',
    wheels: [96, 302],
    r: 20,
    x0: 26,
    x1: 380,
  },
}

interface Props {
  variant: Silhouette
  className?: string
  /** Potong viewBox tepat dari bumper ke bumper, untuk perbandingan ukuran */
  tight?: boolean
  tone?: 'dark' | 'light'
}

/** Siluet samping dari dua tinta datar, pengganti foto selama foto asli belum ada */
export function CarSilhouette({ variant, className, tight = false, tone = 'dark' }: Props) {
  const s = SHAPES[variant]
  const shadowId = useId()
  const viewBox = tight ? `${s.x0} 44 ${s.x1 - s.x0} 96` : '0 28 404 124'
  const ink = tone === 'dark' ? '#2b2926' : '#e8e6e2'
  const glass = tone === 'dark' ? '#6f6a64' : '#9d988f'
  const tyre = tone === 'dark' ? '#151412' : '#cfcbc4'
  const hub = tone === 'dark' ? '#9a958e' : '#5f5a54'

  return (
    <svg viewBox={viewBox} className={className} aria-hidden="true" focusable="false">
      {!tight && (
        <>
          <defs>
            <radialGradient id={shadowId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#000" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#000" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx={(s.x0 + s.x1) / 2} cy="139" rx={(s.x1 - s.x0) / 2 + 8} ry="8" fill={`url(#${shadowId})`} />
        </>
      )}
      <path d={s.body} fill={ink} />
      <path d={s.glass} fill={glass} />
      {s.wheels.map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="116" r={s.r} fill={tyre} />
          <circle cx={cx} cy="116" r={s.r * 0.45} fill={hub} />
        </g>
      ))}
    </svg>
  )
}
