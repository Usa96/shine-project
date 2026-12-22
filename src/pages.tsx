import { useState, type ReactNode } from 'react'
import { Link, NavLink, useParams } from 'react-router'
import { about, audiences, caseStudy, destinations, faqs, gain, placements, register, registerUrl, sectors, stories } from './content.ts'
import { Photo } from './Photo.tsx'
import { Text } from './Text.tsx'

function Hero({ title, lead, image }: { title: string; lead: string; image: string }) {
  return (
    <div className="page-hero">
      <Photo name={image} />
      <div className="inner">
        <h1>{title}</h1>
        <p>{lead}</p>
      </div>
    </div>
  )
}

/** Photo header, content, then a link on to the next page around the wheel. */
function Page({ id, children }: { id: string; children: ReactNode }) {
  const i = destinations.findIndex((d) => d.id === id)
  const page = destinations[i]
  const next = destinations[i + 1]
  return (
    <>
      <Hero title={page.lines.join(' ')} lead={page.lead} image={page.image} />
      <div className={`content ${id}`}>
        <div className="inner">{children}</div>
      </div>
      {next && (
        <Link to={`/${next.id}`} className="next">
          <Photo name={next.image} lazy />
          <span>Next</span>
          <strong>{next.lines.join(' ')}</strong>
        </Link>
      )}
    </>
  )
}

export function About() {
  const [open, setOpen] = useState(0)
  const item = about[open]
  return (
    <Page id="about">
      <div className="choices">
        {about.map(({ label }, i) => (
          <button key={label} aria-pressed={i === open} onClick={() => setOpen(i)}>{label}</button>
        ))}
      </div>
      <div className="split">
        <div aria-live="polite">
          <h2>{item.title}</h2>
          <p><Text>{item.body}</Text></p>
        </div>
        <Photo key={item.image} name={item.image} className="reveal" />
      </div>
    </Page>
  )
}

function FlipCard({ front, back, image }: (typeof gain.cards)[number]) {
  const [flipped, setFlipped] = useState(false)
  return (
    <button className="flip" aria-expanded={flipped} onClick={() => setFlipped(!flipped)}>
      <span className="flip-body">
        <span className="face front"><Photo name={image} lazy /><span>{front}</span></span>
        <span className="face back" aria-hidden={!flipped}>{back}</span>
      </span>
    </button>
  )
}

export function Gain() {
  return (
    <Page id="gain">
      <h2>Press a card to turn it over</h2>
      <div className="cards">{gain.cards.map((card) => <FlipCard key={card.front} {...card} />)}</div>
    </Page>
  )
}

export function Case() {
  const [picked, setPicked] = useState<number | null>(null)
  const choice = picked === null ? null : caseStudy.choices[picked]
  return (
    <Page id="case">
      <p className="setting">{caseStudy.setting}</p>
      <h2>{caseStudy.title}</h2>
      <p className="story">{caseStudy.story}</p>
      <h3>{caseStudy.question}</h3>
      <div className="choices">
        {caseStudy.choices.map((c, i) => (
          <button key={c.label} aria-pressed={i === picked} onClick={() => setPicked(i)}>{c.label}</button>
        ))}
      </div>
      <div className="outcome" aria-live="polite">
        {choice ? (
          <div key={picked} className="reveal">
            <p>{choice.result}</p>
            <p className="discuss">{choice.discuss}</p>
            <p>There is no single right answer. Try another choice.</p>
          </div>
        ) : (
          <p>Choose a response to see what happens.</p>
        )}
      </div>
    </Page>
  )
}

export function Work() {
  const [sector, setSector] = useState<string>('All')
  return (
    <Page id="work">
      <div className="choices" role="group" aria-label="Filter by sector">
        {['All', ...sectors].map((s) => (
          <button key={s} aria-pressed={s === sector} onClick={() => setSector(s)}>{s}</button>
        ))}
      </div>
      <ul className="cards" aria-live="polite">
        {placements.filter((p) => sector === 'All' || p.sector === sector).map((p, i) => (
          <li key={p.sector + i} className="photo-card reveal">
            <Photo name={p.image} lazy />
            <p className="setting">{p.sector}</p>
            <h2><Text>{p.company}</Text></h2>
            <p>{p.role}</p>
          </li>
        ))}
      </ul>
    </Page>
  )
}

export function Fit() {
  return (
    <Page id="fit">
      {faqs.map(({ q, a }) => (
        <details key={q} name="faq">
          <summary>{q}</summary>
          <p><Text>{a}</Text></p>
        </details>
      ))}
      <p><Link to="/stories">Read student stories</Link></p>
    </Page>
  )
}

export function Register() {
  return (
    <Page id="register">
      <div className="split">
        <div>
          <h2>{register.title}</h2>
          {registerUrl ? (
            <>
              <p>{register.body}</p>
              <p>{register.student}</p>
              <p><a className="cta" href={registerUrl}>{register.button}</a></p>
              <p><Text>{register.note}</Text></p>
            </>
          ) : (
            <p>Registration is not open yet.</p>
          )}
        </div>
        <Photo name="collab" lazy />
      </div>
    </Page>
  )
}

export function Stories() {
  return (
    <>
      <Hero title="Student stories" lead="What the month was like, from the people who did it." image="notebook" />
      <div className="content">
        <div className="inner">
          <ul className="cards">
            {stories.map((s, i) => (
              <li key={i} className="photo-card">
                <Photo name={s.image} lazy />
                <p className="setting">{s.summary}</p>
                <h2><Text>{s.name}</Text></h2>
                <details><summary>Read the story</summary><p>{s.body}</p></details>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}

export function Audience() {
  const { id } = useParams()
  const page = audiences.find((a) => a.id === id)
  if (!page) return <NotFound />
  return (
    <>
      <Hero title={page.title} lead={page.lead} image={page.image} />
      <div className="content">
        <div className="inner">
          <nav className="choices" aria-label="Who SHINE is for">
            {audiences.map((a) => <NavLink key={a.id} to={`/for/${a.id}`}>{a.label}</NavLink>)}
          </nav>
          <ul className="points">
            {page.points.map((point) => (
              <li key={point.title}>
                <h2>{point.title}</h2>
                <p><Text>{point.body}</Text></p>
              </li>
            ))}
          </ul>
          {page.to.startsWith('/') ? (
            <Link className="cta" to={page.to}>{page.action}</Link>
          ) : (
            <p><a className="cta" href={page.to}>{page.action}</a> <Text>[TO CONFIRM]</Text></p>
          )}
        </div>
      </div>
    </>
  )
}

export const NotFound = () => (
  <div className="content">
    <div className="inner">
      <h1>Page not found</h1>
      <p><Link to="/">Go to the SHINE home page</Link></p>
    </div>
  </div>
)
