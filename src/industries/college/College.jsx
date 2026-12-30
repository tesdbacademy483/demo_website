import { useState } from 'react'
import './college.css'
import { CollegeArt } from '../art1.jsx'
import { Form, Faq, Foot, Pick, PERSON, inr, go } from '../../lib.jsx'

const courses = [
  { n: 'B.Tech Computer Science', dep: 'Engineering', lvl: 'Undergraduate', yrs: 4, fee: 145000, seats: 120, need: '60% in Physics, Chemistry and Maths' },
  { n: 'B.Tech Mechanical', dep: 'Engineering', lvl: 'Undergraduate', yrs: 4, fee: 128000, seats: 60, need: '55% in Physics, Chemistry and Maths' },
  { n: 'M.Tech Data Science', dep: 'Engineering', lvl: 'Postgraduate', yrs: 2, fee: 162000, seats: 24, need: 'B.Tech or MCA, 60%' },
  { n: 'B.Com Honours', dep: 'Commerce', lvl: 'Undergraduate', yrs: 3, fee: 58000, seats: 90, need: '55% in Class 12' },
  { n: 'MBA', dep: 'Commerce', lvl: 'Postgraduate', yrs: 2, fee: 210000, seats: 60, need: 'Any degree, 50%, and an interview' },
  { n: 'B.Sc Physics', dep: 'Science', lvl: 'Undergraduate', yrs: 3, fee: 46000, seats: 40, need: '55% in Physics and Maths' },
  { n: 'M.Sc Biotechnology', dep: 'Science', lvl: 'Postgraduate', yrs: 2, fee: 84000, seats: 30, need: 'B.Sc in life sciences, 55%' },
  { n: 'BA English', dep: 'Humanities', lvl: 'Undergraduate', yrs: 3, fee: 39000, seats: 50, need: '50% in Class 12' },
  { n: 'MA History', dep: 'Humanities', lvl: 'Postgraduate', yrs: 2, fee: 42000, seats: 25, need: 'BA, 50%' },
]
const links = [['courses', 'Courses'], ['compare', 'Your shortlist'], ['dates', 'Dates'], ['campus', 'Campus'], ['faq', 'Questions'], ['apply', 'Apply']]
const dates = [['1 February', 'Applications open'], ['30 April', 'Applications close'], ['18 May', 'Interviews and tests'], ['2 June', 'First merit list'], ['20 June', 'Fee payment and hostel choice'], ['15 July', 'Classes begin']]

export default function College() {
  const [dep, setDep] = useState('All')
  const [lvl, setLvl] = useState('All')
  const [short, setShort] = useState(['B.Tech Computer Science', 'B.Sc Physics'])
  const list = courses.filter((c) => (dep === 'All' || c.dep === dep) && (lvl === 'All' || c.lvl === lvl))
  const chosen = courses.filter((c) => short.includes(c.n))
  const toggle = (n) => setShort(short.includes(n) ? short.filter((x) => x !== n) : [...short, n].slice(-3))
  return (
    <div className="site college">
      <aside>
        <button className="brand" onClick={() => window.scrollTo(0, 0)}>
          <svg viewBox="0 0 60 70" width="54" aria-hidden="true"><path d="M4 4h52v34q0 22-26 30Q4 60 4 38z" fill="#fff" /><path d="M10 10h40v28q0 17-20 24-20-7-20-24z" fill="#7a1626" /><path d="M16 26q8-5 14 0 6-5 14 0v18q-8-5-14 0-6-5-14 0z" fill="#fff" /></svg>
          Aravalli College
        </button>
        <nav aria-label="Demo website">{links.map(([id, l]) => <button key={id} onClick={() => go(id)}>{l}</button>)}</nav>
      </aside>
      <main>
        <div className="top"><CollegeArt /></div>
        <div className="open"><h1>Admissions for the coming year open on 1 February</h1><p>Nine courses in four departments, on a 60-acre campus with hostels for 1,100 students.</p></div>

        <section id="courses">
          <h2>Find a course</h2>
          <Pick label="Department" options={['All', 'Engineering', 'Commerce', 'Science', 'Humanities']} value={dep} onChange={setDep} />
          <Pick label="Level" options={[['All', 'Any level'], 'Undergraduate', 'Postgraduate']} value={lvl} onChange={setLvl} />
          <ul className="list">
            {list.map((c) => (
              <li key={c.n}>
                <div><h3>{c.n}</h3><p>{c.dep}. {c.yrs} years. {c.seats} seats.</p></div>
                <b>{inr(c.fee)}<small> a year</small></b>
                <button aria-pressed={short.includes(c.n)} onClick={() => toggle(c.n)}>{short.includes(c.n) ? 'Remove' : 'Shortlist'}</button>
              </li>
            ))}
          </ul>
        </section>

        <section id="compare" className="red">
          <h2>Your shortlist</h2>
          {!chosen.length && <p>Shortlist up to three courses to compare them here.</p>}
          <div className="cmp">
            {chosen.map((c) => (
              <article key={c.n}><h3>{c.n}</h3><dl><dt>Length</dt><dd>{c.yrs} years</dd><dt>Full course fee</dt><dd>{inr(c.fee * c.yrs)}</dd><dt>Seats</dt><dd>{c.seats}</dd><dt>You need</dt><dd>{c.need}</dd></dl></article>
            ))}
          </div>
        </section>

        <section id="dates"><h2>Admission dates</h2><ol className="when">{dates.map(([d, t]) => <li key={d}><b>{d}</b>{t}</li>)}</ol></section>

        <section id="campus" className="sand">
          <h2>Life on campus</h2>
          <div className="cols"><p>The central library stays open until midnight in exam months. Four hostels stand within a ten-minute walk of every classroom, each with its own mess and study hall.</p><p>Students run 31 clubs, a radio station and the February festival. The placement office arranges internships from the second year and mock interviews in the final year.</p></div>
        </section>

        <section id="faq"><h2>Questions from applicants</h2><Faq items={[['Can I apply for more than one course?', 'Yes, up to three with one application fee.'], ['Are there scholarships?', 'Merit scholarships cover 25% to 100% of tuition. The application form is the only form you need.'], ['Is hostel compulsory?', 'No. First-year students from other cities get rooms first.']]} /></section>

        <section id="apply" className="red">
          <h2>Start your application</h2>
          <Form
            key={short.join()} site="Aravalli College" type="Course application" button="Submit application"
            extra={{ Shortlist: short.join(', ') || 'None' }}
            fields={[...PERSON, { n: 'email', l: 'Email', t: 'email' }, { n: 'marks', l: 'Marks in last exam (%)', t: 'number' }, { n: 'course', l: 'First choice', t: 'select', o: courses.map((c) => c.n), v: short[0], wide: true }]}
            done={(v) => <h3>{v.name}, your application for {v.course} is started.</h3>}
          />
        </section>
        <Foot name="Aravalli College" lines={['University Road, Hill District', '0294 555 0176', 'admissions@aravalli.example']} />
      </main>
    </div>
  )
}
