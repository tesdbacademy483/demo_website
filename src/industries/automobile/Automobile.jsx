import { useState } from 'react'
import './auto.css'
import { Car, CarArt } from '../art2.jsx'
import { Nav, Form, Faq, Foot, Pick, Range, PERSON, lakh, inr, emi } from '../../lib.jsx'

const cars = [
  { n: 'Ridge', kind: 'suv', t: 'SUV', p: 1485000, seats: 7, fuel: 'Diesel', use: '17.8 km/l', power: '148 bhp', boot: '420 l', c: '#b3231b' },
  { n: 'Ridge E', kind: 'suv', t: 'Electric SUV', p: 1990000, seats: 5, fuel: 'Electric', use: '465 km a charge', power: '174 bhp', boot: '390 l', c: '#1f5f8b' },
  { n: 'Lane', kind: 'sedan', t: 'Sedan', p: 1120000, seats: 5, fuel: 'Petrol', use: '20.1 km/l', power: '118 bhp', boot: '510 l', c: '#24303a' },
  { n: 'Dash', kind: 'hatch', t: 'Hatchback', p: 685000, seats: 5, fuel: 'Petrol', use: '22.4 km/l', power: '82 bhp', boot: '265 l', c: '#e09a12' },
]
const paints = [['Brick red', '#b3231b'], ['Harbour blue', '#1f5f8b'], ['Graphite', '#24303a'], ['Marigold', '#e09a12'], ['Pearl white', '#f4f5f3'], ['Forest', '#2c5e45']]
const jobs = { 'Regular service': 4200, 'Tyres and alignment': 1800, 'Brake check': 950, 'AC service': 2400, 'Wash and polish': 1200, 'Body repair estimate': 0 }

export default function Automobile() {
  const [car, setCar] = useState(cars[0])
  const [paint, setPaint] = useState(paints[0])
  const [down, setDown] = useState(25)
  const [yrs, setYrs] = useState(5)
  const [mode, setMode] = useState('drive')
  const [job, setJob] = useState(['Regular service'])
  const pick = (c) => { setCar(c); setPaint(paints.find((p) => p[1] === c.c)) }
  const m = emi(car.p * (1 - down / 100), 9.2, yrs)
  const bill = job.reduce((s, j) => s + jobs[j], 0)
  return (
    <div className="site auto">
      <Nav brand="MERIDIAN" links={[['range', 'Cars'], ['pay', 'Payment'], ['about', 'Showroom'], ['faq', 'Questions']]} cta={['book', 'Test drive']} />
      <div className="top">
        <div className="pic"><CarArt c={paint[1]} kind={car.kind} /></div>
        <div className="head"><h1>Meridian {car.n}</h1><p>{car.t} from {lakh(car.p)}</p></div>
        <div className="ctrl">
          <Pick label="Model" options={cars.map((c) => c.n)} value={car.n} onChange={(n) => pick(cars.find((c) => c.n === n))} />
          <div className="sw" role="group" aria-label="Paint">{paints.map((p) => <button key={p[0]} aria-label={p[0]} aria-pressed={p === paint} style={{ background: p[1] }} onClick={() => setPaint(p)} />)}<span>{paint[0]}</span></div>
        </div>
        <dl className="spec">{[['Power', car.power], ['Economy', car.use], ['Seats', car.seats], ['Boot', car.boot], ['Fuel', car.fuel]].map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
      </div>

      <section className="sec" id="range">
        <h2>The range</h2>
        <ul className="range4">{cars.map((c) => <li key={c.n}><svg viewBox="30 0 680 330" aria-hidden="true"><Car c={c.c} kind={c.kind} /></svg><h3>{c.n}</h3><p>{c.t}, {c.seats} seats, {c.fuel.toLowerCase()}</p><b>{lakh(c.p)}</b><button onClick={() => { pick(c); window.scrollTo(0, 0) }}>See it in colour</button></li>)}</ul>
      </section>

      <section className="sec pay" id="pay">
        <div><h2>Pay monthly for the {car.n}</h2>
          <Range id="adown" label="Down payment" out={lakh(car.p * down / 100)} min={10} max={70} step={5} value={down} onChange={setDown} />
          <Range id="ayrs" label="Loan length" out={`${yrs} years`} min={1} max={7} value={yrs} onChange={setYrs} /></div>
        <p className="big" aria-live="polite"><b>{inr(m)}</b> a month at a sample rate of 9.2%. Showroom price, before registration and insurance.</p>
      </section>

      <section className="sec" id="book">
        <Pick label="Booking type" options={[['drive', 'Book a test drive'], ['svc', 'Book a service']]} value={mode} onChange={setMode} />
        <div className="cols" key={mode}>
          {mode === 'drive' ? <div><h2>Drive the {car.n}</h2><p>Forty minutes on a route with a flyover, a slow street and a speed hump. We can bring the car to your home within 15 km. Carry your driving licence.</p><svg viewBox="30 0 680 330" aria-hidden="true"><Car c={paint[1]} kind={car.kind} /></svg></div>
            : <div><h2>What does your car need?</h2><div className="pick">{Object.keys(jobs).map((j) => <button key={j} aria-pressed={job.includes(j)} onClick={() => setJob(job.includes(j) ? job.filter((x) => x !== j) : [...job, j])}>{j}{jobs[j] ? ` ${inr(jobs[j])}` : ' free'}</button>)}</div><p className="est">Labour estimate <b>{inr(bill)}</b></p><p>We call before replacing any part.</p></div>}
          <Form site="Meridian Motors" type={mode === 'drive' ? 'Test drive' : 'Service booking'} button={mode === 'drive' ? 'Book test drive' : 'Book service'} extra={mode === 'drive' ? { Car: `${car.n}, ${paint[0]}` } : { Work: job.join(', ') || 'Inspection', Estimate: inr(bill) }}
            fields={[...PERSON, ...(mode === 'svc' ? [{ n: 'reg', l: 'Car number' }] : []), { n: 'date', l: 'Date', t: 'date' }, { n: 'where', l: 'Where', t: 'select', o: mode === 'drive' ? ['At the showroom', 'At my home'] : ['I will bring the car', 'Pick up from home'] }]} />
        </div>
      </section>

      <section className="sec dark" id="about"><div className="cols"><div><h2>Showroom and workshop</h2><p>All four models are on the floor in every colour. Behind the glass wall is a 16-bay workshop, so you can watch the work on your own car.</p></div><dl><div><dt>Showroom</dt><dd>Every day, 10 am to 8 pm</dd></div><div><dt>Workshop</dt><dd>Monday to Saturday, 8 am to 7 pm</dd></div><div><dt>Roadside help</dt><dd>Day and night, 080 555 0191</dd></div></dl></div></section>
      <section className="sec" id="faq"><h2>Questions</h2><Faq items={[['Do you take my old car?', 'Yes. We inspect it for free and take its value off the price.'], ['How long is the wait?', 'Two to six weeks, depending on model and colour.'], ['What does the warranty cover?', 'Three years or 1,00,000 km. The electric battery is covered for eight years.']]} /></section>
      <Foot name="Meridian Motors" lines={['200 Ring Road', '080 555 0190', 'drive@meridian.example']} />
    </div>
  )
}
