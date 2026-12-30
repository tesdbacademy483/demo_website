import { useState } from 'react'
import './fitness.css'
import { GymArt } from '../art2.jsx'
import { Nav, Form, Faq, Foot, Pick, PERSON, inr, go } from '../../lib.jsx'

const week = {
  Mon: [['6:00 am', 'Barbell basics', 'Dev', 4, 60], ['7:30 am', 'Yoga flow', 'Anita', 9, 60], ['6:30 pm', 'Boxing', 'Farhan', 2, 45], ['8:00 pm', 'Mobility', 'Anita', 12, 30]],
  Tue: [['6:00 am', 'Spin', 'Rhea', 6, 45], ['5:30 pm', 'Kids’ movement', 'Rhea', 8, 45], ['7:00 pm', 'Barbell strength', 'Dev', 0, 75]],
  Wed: [['6:00 am', 'Barbell basics', 'Dev', 7, 60], ['7:30 am', 'Yoga flow', 'Anita', 3, 60], ['6:30 pm', 'Boxing', 'Farhan', 5, 45]],
  Thu: [['6:00 am', 'Spin', 'Rhea', 0, 45], ['6:30 pm', 'Kettlebells', 'Farhan', 6, 45], ['8:00 pm', 'Mobility', 'Anita', 10, 30]],
  Fri: [['6:00 am', 'Barbell strength', 'Dev', 5, 75], ['7:00 pm', 'Dance', 'Rhea', 11, 60]],
  Sat: [['7:00 am', 'Outdoor run', 'Farhan', 14, 60], ['9:00 am', 'Open boxing', 'Farhan', 4, 60], ['11:00 am', 'Family yoga', 'Anita', 8, 60]],
}
const plans = [
  { n: 'Floor', p: 1499, l: ['Gym floor, 5 am to 11 pm', 'Locker and showers', 'One plan with a trainer'] },
  { n: 'Floor and classes', p: 2299, l: ['Everything in Floor', 'All 18 weekly classes', 'Two guest passes a month'] },
  { n: 'Coached', p: 4999, l: ['Everything in Floor and classes', 'Eight one-to-one sessions a month', 'Strength review every six weeks'] },
]
const team = [['Dev', 'Strength', 'Teaches the squat, bench and deadlift from an empty bar.', '#ffd23f'], ['Anita', 'Yoga and mobility', 'Fifteen years of teaching, good with stiff backs.', '#fff'], ['Farhan', 'Boxing', 'Former state-level boxer. No sparring unless you ask.', '#e3150f'], ['Rhea', 'Spin and dance', 'Picks the loudest music in the building.', '#8fd8ff']]

export default function Fitness() {
  const [d, setD] = useState('Mon')
  const [cls, setCls] = useState(null)
  const [year, setYear] = useState('monthly')
  const [plan, setPlan] = useState('Floor and classes')
  const price = (p) => (year === 'yearly' ? p * 10 : p)
  const chosen = plans.find((p) => p.n === plan)
  return (
    <div className="site gym">
      <div className="top">
        <GymArt />
        <Nav brand="IRONYARD" links={[['classes', 'Classes'], ['plans', 'Membership'], ['team', 'Trainers'], ['faq', 'Questions']]} cta={['join', 'Free trial']} />
        <h1>Pick it up. Put it down. Come back Thursday.</h1>
      </div>

      <section className="sec" id="classes">
        <h2>This week’s classes</h2>
        <Pick label="Day" options={Object.keys(week)} value={d} onChange={setD} />
        <ul className="tt">
          {week[d].map(([t, n, who, left, min]) => {
            const id = `${d} ${t} ${n}`
            return <li key={id} className={cls === id ? 'on' : ''}><time>{t}</time><h3>{n}</h3><p>{min} minutes with {who}</p><p>{left ? `${left} places left` : 'Full'}</p><button className="btn" disabled={!left} onClick={() => { setCls(id); go('join') }}>{cls === id ? 'Chosen' : 'Book'}</button></li>
          })}
        </ul>
      </section>

      <section className="sec red" id="plans">
        <h2>Membership</h2>
        <Pick label="Billing" options={[['monthly', 'Pay monthly'], ['yearly', 'Pay yearly, 2 months free']]} value={year} onChange={setYear} />
        <div className="plans">{plans.map((p) => (
          <article key={p.n} className={plan === p.n ? 'on' : ''}><h3>{p.n}</h3><b>{inr(price(p.p))}</b><p>{year === 'yearly' ? 'a year' : 'a month'}</p><ul>{p.l.map((x) => <li key={x}>{x}</li>)}</ul><button className="btn" onClick={() => { setPlan(p.n); go('join') }}>{plan === p.n ? 'Selected' : 'Choose'}</button></article>
        ))}</div>
      </section>

      <section className="sec yel" id="team">
        <h2>Trainers</h2>
        <ul className="team">{team.map(([n, s, t, c]) => <li key={n}><svg viewBox="0 0 200 200" aria-hidden="true"><rect width="200" height="200" fill="#111" /><path d="M30 200q0-70 48-74h44q48 4 48 74z" fill={c} /><rect x="84" y="100" width="32" height="34" fill="#7a4426" /><ellipse cx="100" cy="76" rx="34" ry="40" fill="#8a5230" /><path d={n === 'Anita' || n === 'Rhea' ? 'M62 96q-10-70 38-70t38 70q-10-34-22-42-24 14-42 6-8 12-12 36z' : 'M64 70q0-42 36-42t36 42q-12-14-36-14T64 70z'} fill="#3a3a3d" /></svg><h3>{n}</h3><b>{s}</b><p>{t}</p></li>)}</ul>
      </section>

      <section className="sec join" id="join">
        <div><h2>Your first session is free</h2><p>{cls ? <>Class: <b>{cls}</b></> : 'Choose a class above, or just come and use the floor.'}</p><p>Plan you’re looking at: <b>{plan}, {inr(price(chosen.p))} {year === 'yearly' ? 'a year' : 'a month'}</b></p><p>Bring water, a towel and shoes you can jump in. Ask your doctor first if you are recovering from an injury.</p></div>
        <Form site="Ironyard" type="Trial session" button="Book free trial" extra={{ Class: cls || 'Open floor', Plan: `${plan} (${year})` }} fields={[...PERSON, { n: 'date', l: 'First visit', t: 'date' }, { n: 'exp', l: 'Experience', t: 'select', o: ['New to the gym', 'Some experience', 'Train regularly'] }]} done={(v) => <h3>{v.name}, we’ll have a bar ready.</h3>} />
      </section>
      <section className="sec" id="faq"><h2>Questions</h2><Faq items={[['Can I stop any time?', 'Monthly plans end with 7 days’ notice. Yearly plans can be frozen for up to 60 days.'], ['Is there a women-only time?', '10 am to noon, Monday to Friday, on the first floor.'], ['Do you train teenagers?', 'From 14, with a parent’s signature and a trainer present.']]} /></section>
      <Foot name="Ironyard" lines={['Old Tram Depot, Gate 3', '080 555 0148', 'floor@ironyard.example']} />
    </div>
  )
}
