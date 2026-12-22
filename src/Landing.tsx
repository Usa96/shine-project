import { useCallback, useState } from 'react'
import { Link } from 'react-router'
import { audiences, destinations, hero } from './content.ts'
import { reducedMotion } from './flyWheel.ts'
import { Loader } from './Loader.tsx'
import { Photo } from './Photo.tsx'
import { Wheel } from './Wheel.tsx'

let loaderPlayed = false // once per visit; later returns use the shorter page transition

export function Landing() {
  const [loading, setLoading] = useState(() => !loaderPlayed && !reducedMotion())
  const [active, setActive] = useState<string | null>(null)

  const finish = useCallback(() => {
    loaderPlayed = true
    setLoading(false)
  }, [])

  return (
    <>
      <div className="landing" inert={loading}>
        <div className="backdrop">
          <Photo name={hero.image} className="on" />
          {destinations.map(({ id, image }) => (
            <Photo key={id} name={image} className={id === active ? 'on' : ''} />
          ))}
        </div>
        <Link to="/stories" className="stories-link">Student stories</Link>
        <h1>{hero.title}</h1>
        <p>{hero.intro}</p>
        <Wheel onActive={setActive} />
        <nav className="audience-links" aria-label="Who SHINE is for">
          <span>SHINE for:</span>
          {audiences.map(({ id, label }) => <Link key={id} to={`/for/${id}`}>{label}</Link>)}
        </nav>
      </div>
      {loading && <Loader onDone={finish} />}
    </>
  )
}
