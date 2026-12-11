import { useRef, useState } from 'react'
import { person, education, internship, thesis, rice, publication, awards, skills } from './content.js'
import Pipe from './Pipe.jsx'
import { Tank, Exchanger, Reactor, Mixer, Column } from './Equipment.jsx'
import Certificates, { Thumb, Viewer } from './Certificates.jsx'
import portrait from './assets/grad-portrait.webp'
import plant from './assets/lotte-plant.webp'
import team from './assets/lotte-team.webp'
import final from './assets/lotte-final.webp'
import bowl1 from './assets/bowl-1.webp'
import bowl2 from './assets/bowl-2.webp'
import medal from './assets/sinec-medal.webp'
import stage from './assets/sinec-team.webp'
import formal from './assets/formal.webp'

export default function App() {
  const root = useRef(null)
  const [cert, setCert] = useState(null)
  return (
    <div className="sheet" ref={root}>
      <Pipe root={root} />

      <header className="nav">
        <a className="brand" href="#top">Zefania Widuri</a>
        <nav aria-label="Sections">
          <a href="#internship">Internship</a><a href="#projects">Projects</a><a href="#safety">Safety</a><a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-text">
            <h1><span>{person.first}</span> <span>{person.middle}</span> <span>{person.last}</span></h1>
            <p className="lede">Industrial chemical engineering graduate who keeps processes stable and people safe. Follow the line to see how I work.</p>
            <div className="actions">
              <a className="btn" href={`mailto:${person.email}`}>Email me</a>
              <a className="btn ghost" href={person.cv} download>Download CV</a>
            </div>
          </div>
          <div className="vessel" data-unit data-on>
            <i data-port="in" style={{ left: '50%', top: '50%' }} />
            <span className="nozzle top" />
            <div className="glass"><img src={formal} alt="Zefania smiling in her blue Diponegoro University blazer" fetchPriority="high" /></div>
            <span className="nozzle bottom" />
            <i data-port="out" style={{ left: '50%', top: '100%' }} />
          </div>
        </section>

        <section className="unit" id="education">
          <div className="art"><Tank gpa={education.gpa} scale={education.scale} /></div>
          <div className="text">
            <h2>Four years of feedstock</h2>
            <p className="where">{education.school}, {education.city}<br />{education.when}</p>
            <p>{education.degree}, graduated {education.honour.toLowerCase()}.</p>
            <ul className="plain">{education.coursework.map(c => <li key={c}>{c}</li>)}</ul>
          </div>
        </section>

        <section className="unit flip dark" id="internship">
          <div className="art"><Exchanger /></div>
          <div className="text">
            <h2>Inside a working petrochemical plant</h2>
            <p className="where">{internship.company}, {internship.city}<br />{internship.when}</p>
            <p>{internship.title}.</p>
            <dl>{internship.points.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
          </div>
          <div className="photos">
            <img src={plant} alt="Zefania in a yellow hard hat on a platform above the Lotte Chemical Titan plant in Cilegon" loading="lazy" />
            <img src={team} alt="Zefania and the intern group in hard hats on the plant, tanks and harbour behind them" loading="lazy" />
            <img src={final} alt="Zefania holding a laptop with her final internship presentation" loading="lazy" />
          </div>
        </section>

        <section className="unit" id="projects">
          <div className="art"><Reactor /></div>
          <div className="text">
            <h2>A plant designed from zero</h2>
            <p className="where">Final project<br />{thesis.when}</p>
            <p className="capacity"><strong>{thesis.capacity}</strong> {thesis.unit}</p>
            <p>A preliminary design for making phenylacetic acid by hydrolysing benzyl cyanide with sulfuric acid. I carried it from balances through to economics.</p>
            <ul className="plain">{thesis.scope.map(c => <li key={c}>{c}</li>)}</ul>
          </div>
        </section>

        <section className="unit flip" id="rice">
          <div className="art"><Mixer flours={rice.flours} /></div>
          <div className="text">
            <h2>{rice.title}</h2>
            <p className="where">Product development, {education.school}<br />{rice.when}</p>
            <p>{rice.text}</p>
            <ul className="plain">{rice.tests.map(c => <li key={c}>{c}</li>)}</ul>
            <div className="bowls"><img src={bowl1} alt="A bowl of finished analog rice" loading="lazy" /><img src={bowl2} alt="" loading="lazy" /></div>
            <div className="paper">
              <Thumb cert={publication} onOpen={setCert} />
              <div>
                <h3>Paper author at ICIMICE 2025</h3>
                <p><cite>{rice.paper}</cite></p>
                <p>{publication.event}. {publication.where}, {publication.when}. {rice.status}.</p>
                <p>Written with {publication.coauthors.slice(0, -1).join(', ')} and {publication.coauthors.at(-1)}.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="unit tall" id="awards">
          <div className="art"><Column /></div>
          <div className="text draws">
            {awards.map((a, i) => (
              <article key={a.idea}>
                <h2>{a.idea}</h2>
                <p className="where">{a.place}, {a.cat}<br />{a.event}, {a.when}</p>
                <p>{a.text}</p>
                {i === 0 && <div className="pair">
                  <img src={medal} alt="Zefania holding the SINEC bronze medal and award sign" loading="lazy" />
                  <img src={stage} alt="Zefania and teammates with the SINEC award in Yogyakarta" loading="lazy" />
                </div>}
              </article>
            ))}
          </div>
        </section>

        <section className="header-line" id="safety">
          <div className="lane" data-unit><i data-port="in" style={{ left: '50%', top: 0 }} /><i data-port="out" style={{ left: '50%', top: '100%' }} /></div>
          <div className="rows">
            <h2>Every valve checked before start-up</h2>
            <Certificates onOpen={setCert} />
            <div className="skills">
              <div><h3>Process</h3><p>{skills.technical.join(', ')}</p></div>
              <div><h3>Software</h3><p>{skills.tools.join(', ')}</p></div>
              <div><h3>With people</h3><p>{skills.people.join(', ')}</p></div>
              <div><h3>Languages</h3><p>{skills.languages.map(([l, n]) => n ? `${l} (${n})` : l).join(', ')}</p></div>
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="end" data-unit><i data-port="in" style={{ left: '50%', top: 0 }} /><i data-port="out" style={{ left: '50%', top: '100%' }} /></div>
          <div className="contact-text">
            <h2>Ready to come on line</h2>
            <p>I can join immediately and I am ready to work in shifts.</p>
            <div className="actions">
              <a className="btn" href={`mailto:${person.email}`}>{person.email}</a>
              <a className="btn ghost" href={person.whatsapp} target="_blank" rel="noreferrer">WhatsApp {person.phone}</a>
              <a className="btn ghost" href={person.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a className="btn ghost" href={person.cv} download>Download CV</a>
            </div>
            <p className="place">{person.first} {person.middle} {person.last}, {person.place}</p>
          </div>
          <img className="stand" src={portrait} alt="Zefania in a graduation cap, batik and lace kebaya and gold cum laude sash, holding a Universitas Diponegoro diploma folder" loading="lazy" />
        </section>
      </main>
      <Viewer file={cert} onFile={setCert} />
    </div>
  )
}
