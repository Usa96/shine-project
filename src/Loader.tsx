import { useEffect, useRef } from 'react'
import { flyWheel, photoReady, wait } from './flyWheel.ts'
import { Rings } from './Wheel.tsx'

// Horizontal extent of each letter in public/shine-letters.png (1210 x 387).
const LETTERS = [[0, 240], [240, 300], [560, 70], [675, 285], [975, 235]]

/** Builds the logo, then hands over to the landing page's wheel (`.rings`), which must be rendered underneath. */
export function Loader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const wheel = useRef<SVGGElement>(null)

  useEffect(() => {
    let cancelled = false
    async function play() {
      await Promise.all([wait(1900), photoReady('.backdrop img', 5000)])
      const target = document.querySelector('.rings')
      if (cancelled || !root.current || !wheel.current || !target) return
      root.current.classList.add('leaving')
      const unit = wheel.current.ownerSVGElement!.getBoundingClientRect().width / 1210
      await flyWheel(root.current, wheel.current, target, 750, unit)
      if (!cancelled) onDone()
    }
    play()
    window.addEventListener('keydown', onDone) // any key skips, like a click
    return () => {
      cancelled = true
      window.removeEventListener('keydown', onDone)
    }
  }, [onDone])

  return (
    <div className="loader" ref={root} onClick={onDone} aria-hidden="true">
      <svg viewBox="0 0 1210 387">
        {LETTERS.map(([x, width], i) => (
          <g key={x}>
            <clipPath id={`letter-${i}`}><rect x={x} width={width} height="387" /></clipPath>
            <g className="letter" style={{ animationDelay: `${650 + i * 90}ms` }}>
              <image href={`${import.meta.env.BASE_URL}shine-letters.png`} width="1210" height="387" clipPath={`url(#letter-${i})`} />
            </g>
          </g>
        ))}
        <g ref={wheel} className="loader-wheel">
          <g transform="translate(591.5 89.5) scale(.9)"><Rings /></g>
        </g>
      </svg>
    </div>
  )
}
