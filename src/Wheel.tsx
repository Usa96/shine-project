import { Link } from 'react-router'
import { destinations } from './content.ts'
import { DISC, PAIRS, SEGMENTS, point, slice, spans } from './wheel.ts'

const OUTER = ['#612044', '#a24676', '#a4adb5']
const INNER = ['#4a0d2c', '#952a62', '#7d8792']

export const Rings = () =>
  spans(SEGMENTS).map((span, i) => (
    <g key={i} className="piece" style={{ animationDelay: `calc(${i} * var(--step, 55ms))` }}>
      <path d={slice(66, 100, span, 1.6)} fill={OUTER[i % 3]} />
      <path d={slice(41, 68, span, 3)} fill={INNER[i % 3]} />
    </g>
  ))

export const MiniWheel = () => (
  <svg viewBox="-100 -100 200 200" aria-hidden="true">
    <Rings />
  </svg>
)

export function Wheel({ onActive }: { onActive: (id: string | null) => void }) {
  const events = (id: string) => ({
    onMouseEnter: () => onActive(id),
    onMouseLeave: () => onActive(null),
    onFocus: () => onActive(id),
    onBlur: () => onActive(null),
  })

  return (
    <nav className="wheel" aria-label="Pages">
      <svg viewBox="-205 -112 410 224">
        <circle className="disc" r={DISC} aria-hidden="true" />
        <g className="rings" aria-hidden="true">
          <Rings />
        </g>
        <g className="wheel-links">
          {spans(PAIRS).map((span, i) => {
            const { id, lines } = destinations[i]
            const [x, y] = point(116, (span.start + span.end) / 2)
            return (
              <Link key={id} to={`/${id}`} aria-label={lines.join(' ')} {...events(id)}>
                <path className="hit" d={slice(41, 101, span)} />
                <text className="label" x={x} y={y + 3} textAnchor={x > 0 ? 'start' : 'end'}>
                  {lines.join(' ')}
                </text>
                <text className="centre" textAnchor="middle">
                  <tspan x="0" y="-2">{lines[0]}</tspan>
                  <tspan x="0" y="10">{lines[1]}</tspan>
                </text>
              </Link>
            )
          })}
        </g>
      </svg>
      <ul className="wheel-buttons">
        {destinations.map(({ id, lines }) => (
          <li key={id}>
            <Link to={`/${id}`} {...events(id)}>{lines.join(' ')}</Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
