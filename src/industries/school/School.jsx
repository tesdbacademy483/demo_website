import { useState } from 'react'
import './school.css'
import { SchoolArt } from '../art1.jsx'
import { Nav, Form, Faq, Foot, Pick, inr, go } from '../../lib.jsx'

const stages = [
  { id: 'Nursery to UKG', ages: '3 to 5 years', fee: 38000, extra: 6000, learn: 'Stories, numbers, clay, water play and a nap room.', day: '9 am to 12:30 pm', size: 20 },
  { id: 'Class 1 to 5', ages: '6 to 10 years', fee: 52000, extra: 8000, learn: 'Reading every day, maths with objects, science corner, two languages.', day: '8:30 am to 2:45 pm', size: 28 },
  { id: 'Class 6 to 8', ages: '11 to 13 years', fee: 61000, extra: 10000, learn: 'Labs begin, coding club, third language, team sports.', day: '8:30 am to 3:30 pm', size: 30 },
  { id: 'Class 9 to 12', ages: '14 to 17 years', fee: 74000, extra: 14000, learn: 'Board exam preparation, science, commerce and humanities streams.', day: '8:15 am to 4 pm', size: 30 },
]
const months = {
  April: [['3', 'School reopens'], ['14', 'Holiday'], ['25', 'Parents meet teachers']],
  July: [['5', 'Science fair'], ['19', 'First unit test starts'], ['30', 'Tree planting day']],
  October: [['4', 'Half-yearly exams'], ['18', 'Holiday week begins'], ['31', 'Art exhibition']],
  January: [['12', 'Sports day'], ['26', 'Republic Day assembly'], ['30', 'Admissions close']],
}
const life = [['Library', '9,000 books and a reading tree', '#e5432d'], ['Playground', 'Football, kho-kho and a climbing wall', '#1f9d63'], ['Labs', 'Physics, chemistry, biology, computers', '#1c2f6b'], ['Music and art', 'Tabla, keyboard, choir, pottery', '#8a3ab0'], ['Buses', '14 routes with an attendant on each', '#e87700'], ['Kitchen', 'Hot vegetarian lunch cooked here', '#0d7fae']]

export default function School() {
  const [st, setSt] = useState('Class 1 to 5')
  const [m, setM] = useState('January')
  const s = stages.find((x) => x.id === st)
  return (
    <div className="site school">
      <Nav brand="Marigold School" links={[['fees', 'Classes and fees'], ['life', 'Campus'], ['calendar', 'Calendar'], ['faq', 'Questions']]} cta={['apply', 'Apply now']} />
      <div className="top">
        <div className="say">
          <h1>A school your child runs towards</h1>
          <p>Nursery to Class 12 on a green campus, with small classes and time to play.</p>
          <button className="btn" onClick={() => go('apply')}>Apply for admission</button>
        </div>
        <div className="pic"><SchoolArt /></div>
      </div>

      <section className="sec yellow" id="fees">
        <h2>Which class is your child joining?</h2>
        <Pick label="Class group" options={stages.map((x) => x.id)} value={st} onChange={setSt} />
        <div className="slate" aria-live="polite">
          <div><h3>{s.id}</h3><p>Ages {s.ages}. {s.learn}</p><p>School day: {s.day}. Up to {s.size} children in a class.</p></div>
          <dl><div><dt>Tuition for the year</dt><dd>{inr(s.fee)}</dd></div><div><dt>Books, lab and activities</dt><dd>{inr(s.extra)}</dd></div><div><dt>Per term, three terms</dt><dd>{inr((s.fee + s.extra) / 3)}</dd></div><div className="sum"><dt>Year total</dt><dd>{inr(s.fee + s.extra)}</dd></div></dl>
        </div>
      </section>

      <section className="sec" id="life">
        <h2>What’s on campus</h2>
        <ul className="life">{life.map(([t, d, c]) => <li key={t} style={{ background: c }}><h3>{t}</h3><p>{d}</p></li>)}</ul>
      </section>

      <section className="sec sky" id="calendar">
        <h2>School calendar</h2>
        <Pick label="Month" options={Object.keys(months)} value={m} onChange={setM} />
        <ul className="cal">{months[m].map(([d, t]) => <li key={d}><b>{d}</b><span>{m}</span><h3>{t}</h3></li>)}</ul>
      </section>

      <section className="sec split" id="apply">
        <div><h2>Apply for admission</h2><p>Fill in this form, visit the school with your child, then bring the birth certificate and last report card. We answer within five school days.</p><p>The first visit is a chat and a walk around. There is no entrance test before Class 6.</p></div>
        <Form
          site="Marigold School" type="Admission application" button="Send application"
          fields={[{ n: 'child', l: 'Child’s name' }, { n: 'cls', l: 'Class', t: 'select', o: stages.map((x) => x.id), v: st }, { n: 'name', l: 'Parent’s name' }, { n: 'phone', l: 'Phone', t: 'tel' }, { n: 'visit', l: 'Visit date', t: 'date' }, { n: 'bus', l: 'School bus', t: 'select', o: ['Not needed', 'Needed'] }]}
          done={(v) => <h3>We look forward to meeting {v.child}!</h3>}
        />
      </section>

      <section className="sec yellow" id="faq">
        <h2>Parents often ask</h2>
        <Faq items={[['Which board do you follow?', 'This sample school follows CBSE from Class 1 to Class 12.'], ['Can we join mid-year?', 'Yes, if there is a seat. Fees are charged from the month you join.'], ['Is there after-school care?', 'Until 6 pm on school days for Class 5 and below.'], ['Do you give fee help?', 'A second child gets 10% off tuition.']]} />
      </section>
      <Foot name="Marigold School" lines={['12 Garden Lane, Lakeview', '044 555 0117', 'office@marigold.example']} />
    </div>
  )
}
