import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { flyWheel, photoReady, reducedMotion, wait } from './flyWheel.ts'
import { MiniWheel } from './Wheel.tsx'

/**
 * Plays between pages for every internal link, wherever it is. Browser back and forward,
 * new-tab clicks and reduced motion are left to work instantly.
 */
export function PageTransition() {
  // `navigate` is a new function on every page, so keep it out of the effect's dependencies:
  // otherwise changing page would restart the animation and navigate twice.
  const navigate = useRef(useNavigate())
  const [from, setFrom] = useState<{ path: string; x: number; y: number } | null>(null)
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest('a')
      const path = link?.getAttribute('href')
      if (!path?.startsWith('/') || path === location.pathname || reducedMotion()) return
      if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      e.preventDefault() // React Router then leaves the click to us
      const box = link!.getBoundingClientRect()
      const keyboard = e.detail === 0
      setFrom({
        path: path.slice(import.meta.env.BASE_URL.length - 1), // the router adds the base back
        x: keyboard ? box.x + box.width / 2 : e.clientX,
        y: keyboard ? box.y + box.height / 2 : e.clientY,
      })
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])

  useEffect(() => {
    if (!from) return
    let cancelled = false
    async function play({ path, x, y }: NonNullable<typeof from>) {
      const screen = root.current!
      await screen.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${Math.hypot(innerWidth, innerHeight)}px at ${x}px ${y}px)`] },
        { duration: 350, easing: 'cubic-bezier(.5, 0, .7, .4)' },
      ).finished
      if (cancelled) return
      navigate.current(path)
      const deadline = performance.now() + 1000
      while (document.querySelector('main')?.dataset.path !== path && performance.now() < deadline) await wait(16)
      await Promise.all([wait(300), photoReady('.page-hero img, .backdrop img', 1200)])
      const target = document.querySelector('.rings, .corner svg')
      if (!cancelled && target) await flyWheel(screen, screen.firstElementChild!, target, 380)
      if (!cancelled) setFrom(null)
    }
    play(from)
    return () => { cancelled = true }
  }, [from])

  return from && <div className="transition" ref={root} aria-hidden="true"><MiniWheel /></div>
}
