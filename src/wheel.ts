// Geometry of the SHINE logo wheel. Angles are degrees clockwise from 12 o'clock.
export const SEGMENTS = 12
export const PAIRS = 6
/** White disc radius behind the wheel, whose own radius is 100. White screens close down to this circle. */
export const DISC = 108

export type Span = { start: number; end: number }

export const spans = (count: number): Span[] =>
  Array.from({ length: count }, (_, i) => ({ start: (i * 360) / count, end: ((i + 1) * 360) / count }))

export function point(radius: number, angle: number): [number, number] {
  const rad = (angle * Math.PI) / 180
  return [+(radius * Math.sin(rad)).toFixed(3), +(-radius * Math.cos(rad)).toFixed(3)]
}

/** Ring slice between two radii. `gap` trims degrees off both sides. Spans must be under 180 degrees. */
export function slice(inner: number, outer: number, { start, end }: Span, gap = 0): string {
  const a = start + gap
  const b = end - gap
  return [
    `M${point(outer, a)}`,
    `A${outer},${outer} 0 0 1 ${point(outer, b)}`,
    `L${point(inner, b)}`,
    `A${inner},${inner} 0 0 0 ${point(inner, a)}`,
    'Z',
  ].join(' ')
}
