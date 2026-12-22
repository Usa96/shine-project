import { DISC } from './wheel.ts'

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches
export const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

/** Resolves when the photo is ready to paint, or after `cap` ms so a slow network never traps anyone. */
export const photoReady = (selector: string, cap: number) => {
  const photo = new Image()
  photo.src = document.querySelector<HTMLImageElement>(selector)?.src ?? ''
  return Promise.race([photo.decode().catch(() => {}), wait(cap)])
}

/**
 * Shared exit for the loading screen and page changes: the wheel flies onto `target`,
 * then the white screen closes down to the disc around it.
 * `unit` is how many screen pixels one CSS pixel covers inside the wheel's own SVG.
 */
export async function flyWheel(screen: Element, wheel: Element, target: Element, ms: number, unit = 1) {
  const from = wheel.getBoundingClientRect()
  const to = target.getBoundingClientRect()
  const x = to.x + to.width / 2
  const y = to.y + to.height / 2
  const dx = (x - from.x - from.width / 2) / unit
  const dy = (y - from.y - from.height / 2) / unit
  await wheel.animate(
    { transform: ['none', `translate(${dx}px, ${dy}px) rotate(90deg) scale(${to.width / from.width})`] },
    { duration: ms, easing: 'cubic-bezier(.6, 0, .2, 1)', fill: 'forwards' },
  ).finished
  await screen.animate(
    { clipPath: [`circle(${Math.hypot(innerWidth, innerHeight)}px at ${x}px ${y}px)`, `circle(${(to.width / 200) * DISC}px at ${x}px ${y}px)`] },
    { duration: ms, easing: 'cubic-bezier(.3, 0, .1, 1)', fill: 'forwards' },
  ).finished
}
