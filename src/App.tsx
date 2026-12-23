import { useEffect, useRef } from 'react'
import { Link, NavLink, Route, Routes, useLocation, useNavigationType } from 'react-router'
import { audiences, destinations } from './content.ts'
import { Landing } from './Landing.tsx'
import { About, Audience, Case, Fit, Gain, NotFound, Register, Stories, Work } from './pages.tsx'
import { PageTransition } from './PageTransition.tsx'
import { MiniWheel } from './Wheel.tsx'

/** Bottom-right on every inner page: straight home, or the full menu. */
function Corner() {
  const dialog = useRef<HTMLDialogElement>(null)
  const close = () => dialog.current?.close()
  return (
    <>
      <nav className="corner" aria-label="Shortcuts">
        <Link to="/"><MiniWheel />Home</Link>
        <button aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>Menu</button>
      </nav>
      <dialog ref={dialog} aria-label="Menu" onClick={(e) => e.target === dialog.current && close()}>
        <nav aria-label="All pages">
          <div className="menu-columns">
            <div>
              <h2>Explore</h2>
              <Link to="/" onClick={close}>Home</Link>
              {destinations.map(({ id, lines }) => (
                <NavLink key={id} to={`/${id}`} onClick={close}>{lines.join(' ')}</NavLink>
              ))}
              <NavLink to="/stories" onClick={close}>Student stories</NavLink>
            </div>
            <div>
              <h2>SHINE for</h2>
              {audiences.map(({ id, label }) => (
                <NavLink key={id} to={`/for/${id}`} onClick={close}>{label}</NavLink>
              ))}
            </div>
          </div>
          <button onClick={close}>Close</button>
        </nav>
      </dialog>
    </>
  )
}

const titleFor = (pathname: string) =>
  destinations.find((d) => `/${d.id}` === pathname)?.lines.join(' ') ??
  audiences.find((a) => `/for/${a.id}` === pathname)?.title ??
  (pathname === '/stories' ? 'Student stories' : undefined)

export function App() {
  const { pathname } = useLocation()
  const type = useNavigationType()
  const main = useRef<HTMLElement>(null)
  const previous = useRef(pathname)
  const landing = pathname === '/'

  useEffect(() => {
    const title = titleFor(pathname)
    document.title = title ? `${title} | SHINE` : 'SHINE'
    if (previous.current === pathname) return
    previous.current = pathname
    if (type !== 'POP') window.scrollTo(0, 0)
    main.current?.focus({ preventScroll: true }) // so keyboard and screen reader users start at the new page
  }, [pathname, type])

  return (
    <>
      {!landing && (
        <>
          <a className="skip" href="#main">Skip to content</a>
          <header>
            <Link to="/"><img src={`${import.meta.env.BASE_URL}shine-logo.png`} alt="SHINE home" width="1210" height="387" /></Link>
            <nav aria-label="Main">
              {audiences.map(({ id, label }) => <NavLink key={id} to={`/for/${id}`}>{label}</NavLink>)}
              <NavLink to="/stories" className="stories">Student stories</NavLink>
            </nav>
          </header>
        </>
      )}
      <main id="main" ref={main} tabIndex={-1} key={pathname} data-path={pathname}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/about" element={<About />} />
          <Route path="/gain" element={<Gain />} />
          <Route path="/case" element={<Case />} />
          <Route path="/work" element={<Work />} />
          <Route path="/fit" element={<Fit />} />
          <Route path="/register" element={<Register />} />
          <Route path="/stories" element={<Stories />} />
          <Route path="/for/:id" element={<Audience />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!landing && <Corner />}
      <PageTransition />
    </>
  )
}
