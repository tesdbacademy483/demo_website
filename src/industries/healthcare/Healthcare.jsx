import { useState } from 'react'
import './health.css'
import { HealthArt } from '../art1.jsx'
import { Nav, Form, Faq, Foot, Pick, PERSON, day, inr, niceDate, go } from '../../lib.jsx'

const docs = [
  { n: 'Dr. Kavitha Raman', s: 'Heart', q: 'Cardiologist', yrs: 18, fee: 900, lang: 'Tamil, English', hair: '#1e1512', coat: '#d96b8a', w: 1 },
  { n: 'Dr. Imran Sheikh', s: 'Bones and joints', q: 'Orthopaedic surgeon', yrs: 14, fee: 800, lang: 'Hindi, English', hair: '#2b2b2e', coat: '#3f7fb0' },
  { n: 'Dr. Leela Thomas', s: 'Children', q: 'Paediatrician', yrs: 11, fee: 600, lang: 'Malayalam, English', hair: '#3a2218', coat: '#e0a32e', w: 1 },
  { n: 'Dr. Arjun Mehta', s: 'General medicine', q: 'Physician', yrs: 22, fee: 500, lang: 'Gujarati, Hindi, English', hair: '#8a8a8f', coat: '#0c8f86' },
  { n: 'Dr. Sana Qureshi', s: 'Women’s health', q: 'Gynaecologist', yrs: 16, fee: 800, lang: 'Urdu, Hindi, English', hair: '#1e1512', coat: '#8b5bb0', w: 1 },
  { n: 'Dr. Vikram Nair', s: 'Teeth', q: 'Dentist', yrs: 9, fee: 450, lang: 'Malayalam, Tamil, English', hair: '#1e1512', coat: '#4f9a5a' },
]
const Face = ({ d }) => (
  <svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" fill="#bfe9e1" />{d.w && <path d="M28 60q-4-46 32-46t32 46v34H28z" fill={d.hair} />}<path d="M14 120q2-34 34-36h24q32 2 34 36z" fill="#fff" /><path d="M46 84l14 26 14-26z" fill={d.coat} /><rect x="50" y="68" width="20" height="22" fill="#94593a" /><ellipse cx="60" cy="52" rx="23" ry="28" fill="#a96b42" /><path d="M36 50q-4-34 24-34t24 34q-6-18-20-20-18 0-28 20z" fill={d.hair} /><circle cx="51" cy="54" r="2.500" fill="#1e1512" /><circle cx="69" cy="54" r="2.500" fill="#1e1512" /><path d="M52 66q8 6 16 0" stroke="#5e2f1c" strokeWidth="2.500" fill="none" /></svg>
)
const times = ['9:00 am', '9:30 am', '10:15 am', '11:00 am', '11:45 am', '4:30 pm', '5:15 pm', '6:00 pm', '6:45 pm']
const taken = (d, dt, i) => (d.n.length * 3 + +dt.slice(-2) * 5 + i * 7) % 4 === 0

export default function Healthcare() {
  const [spec, setSpec] = useState('All')
  const [doc, setDoc] = useState(docs[0])
  const days = [1, 2, 3, 4, 5].map(day)
  const [date, setDate] = useState(days[0])
  const [slot, setSlot] = useState('')
  const choose = (d) => { setDoc(d); setSlot(''); go('slots') }
  return (
    <div className="site health">
      <p className="alert">Emergency? Call 108 for an ambulance. Our emergency entrance is open day and night.</p>
      <Nav brand={<><svg viewBox="0 0 24 24" width="30" aria-hidden="true"><path d="M9 2h6v7h7v6h-7v7H9v-7H2V9h7z" fill="#0c8f86" /></svg>Sanjeevan Hospital</>} links={[['doctors', 'Doctors'], ['care', 'Departments'], ['about', 'About'], ['faq', 'Questions']]} cta={['slots', 'Book a visit']} />
      <div className="top">
        <div className="pic"><HealthArt /></div>
        <div className="say">
          <h1>See the right doctor this week</h1>
          <label htmlFor="need">What do you need help with?</label>
          <select id="need" className="ctl" value={spec} onChange={(e) => { setSpec(e.target.value); go('doctors') }}><option value="All">All departments</option>{docs.map((d) => <option key={d.s}>{d.s}</option>)}</select>
          <button className="btn" onClick={() => go('doctors')}>Find a doctor</button>
        </div>
      </div>

      <section className="sec" id="doctors">
        <h2>Doctors</h2>
        <Pick label="Department" options={['All', ...docs.map((d) => d.s)]} value={spec} onChange={setSpec} />
        <ul className="docs">
          {docs.filter((d) => spec === 'All' || d.s === spec).map((d) => (
            <li key={d.n}><Face d={d} /><div><h3>{d.n}</h3><p>{d.q}, {d.yrs} years</p><p>{d.lang}</p><p><b>{inr(d.fee)}</b> a visit</p><button className="btn" onClick={() => choose(d)}>See free times</button></div></li>
          ))}
        </ul>
      </section>

      <section className="sec slots" id="slots">
        <div>
          <h2>Book with {doc.n}</h2>
          <h3>Choose a day</h3><Pick label="Day" options={days.map((d) => [d, niceDate(d)])} value={date} onChange={(d) => { setDate(d); setSlot('') }} />
          <h3>Choose a time</h3>
          <div className="pick" role="group" aria-label="Time">{times.map((t, i) => <button key={t} disabled={taken(doc, date, i)} aria-pressed={slot === t} onClick={() => setSlot(t)}>{t}</button>)}</div>
          <p>Crossed-out times are taken.</p>
        </div>
        <div className="card">
          <p className="chosen" aria-live="polite">{slot ? `${niceDate(date)} at ${slot}. ${inr(doc.fee)}, paid at the desk.` : 'Pick a free time to continue.'}</p>
          {slot && <Form
            site="Sanjeevan Hospital" type="Appointment" button="Confirm appointment"
            extra={{ Doctor: doc.n, Date: date, Time: slot }}
            fields={[{ n: 'name', l: 'Patient’s name' }, PERSON[1], { n: 'age', l: 'Age', t: 'number' }, { n: 'first', l: 'Visit', t: 'select', o: ['First visit', 'Follow-up'] }]}
            done={() => <h3>{doc.n} will see you {niceDate(date)} at {slot}.</h3>}
          />}
        </div>
      </section>

      <section className="sec" id="care">
        <h2>Departments and services</h2>
        <ul className="care">{[['Emergency', 'Open 24 hours'], ['Laboratory', 'Reports online the same day'], ['Scans', 'X-ray, CT, MRI, ultrasound'], ['Pharmacy', 'Open 24 hours, ground floor'], ['Physiotherapy', '7 am to 8 pm'], ['Health check-ups', 'Packages from ₹1,800'], ['Maternity', 'Delivery rooms and newborn care'], ['Home visits', 'Nurses within 10 km']].map(([a, b]) => <li key={a}><h3>{a}</h3><p>{b}</p></li>)}</ul>
      </section>

      <section className="sec mint" id="about">
        <div><h2>About the hospital</h2><p>A 150-bed hospital with six operating rooms. Family can stay in every room, and one coordinator follows each patient from admission to going home.</p><p>Visiting hours are 10 am to noon and 5 pm to 7 pm.</p></div>
        <div id="faq"><Faq items={[['What should I bring?', 'Photo ID, old reports, a list of your medicines and your insurance card.'], ['Do you accept insurance?', 'Cashless treatment with most insurers. The desk checks your policy before admission.'], ['Can I change my appointment?', 'Yes, free of charge until two hours before.']]} /></div>
      </section>
      <Foot name="Sanjeevan Hospital" lines={['88 Temple Road, City Centre', '044 555 0188', 'care@sanjeevan.example']} />
    </div>
  )
}
