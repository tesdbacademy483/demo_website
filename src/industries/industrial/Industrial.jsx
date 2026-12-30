import { useState } from 'react'
import './industrial.css'
import { IndustrialArt } from '../art1.jsx'
import { Nav, Form, Faq, Foot, Pick, PERSON, go } from '../../lib.jsx'

const parts = [
  { code: 'GR-210', n: 'Spur gear', cat: 'Gears', mat: 'EN24 steel', range: '40 to 620 mm', moq: 10, days: 18, d: 'gear' },
  { code: 'GR-340', n: 'Helical gear', cat: 'Gears', mat: '20MnCr5 steel', range: '60 to 480 mm', moq: 10, days: 24, d: 'gear' },
  { code: 'CS-115', n: 'Pump housing', cat: 'Castings', mat: 'Grey iron FG260', range: '5 to 180 kg', moq: 25, days: 30, d: 'house' },
  { code: 'CS-128', n: 'Valve body', cat: 'Castings', mat: 'SG iron 500/7', range: '2 to 90 kg', moq: 50, days: 28, d: 'valve' },
  { code: 'SH-070', n: 'Drive shaft', cat: 'Shafts', mat: 'EN8 steel', range: '20 to 180 mm dia', moq: 20, days: 14, d: 'shaft' },
  { code: 'SH-092', n: 'Splined shaft', cat: 'Shafts', mat: 'EN19 steel', range: '25 to 120 mm dia', moq: 20, days: 21, d: 'shaft' },
  { code: 'FB-301', n: 'Machine base frame', cat: 'Fabrication', mat: 'IS 2062 plate', range: 'Up to 6 m', moq: 1, days: 25, d: 'frame' },
  { code: 'FB-316', n: 'Conveyor bracket', cat: 'Fabrication', mat: 'Galvanised steel', range: '100 to 900 mm', moq: 100, days: 12, d: 'frame' },
]
const Draw = ({ d }) => (
  <svg viewBox="0 0 80 60" width="76" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.500">
    {{ gear: <><circle cx="40" cy="30" r="19" /><circle cx="40" cy="30" r="24" strokeDasharray="5 4.400" strokeWidth="6" /><circle cx="40" cy="30" r="7" /></>, house: <><path d="M14 50V28a22 22 0 0 1 44 0v22zM58 20h14v18H58" /><circle cx="36" cy="28" r="10" /></>, valve: <><path d="M8 20l24 12v-4h16v4l24-12v30L48 40H32L8 50zM40 28V10M28 10h24" /></>, shaft: <><path d="M4 24h16v-6h28v6h14v4h14v6H62v4H48v6H20v-6H4z" /><path d="M0 31h80" strokeDasharray="8 3 2 3" strokeWidth="1" /></>, frame: <><path d="M8 52V14h64v38M8 14l32 38 32-38M4 52h72" /></> }[d]}
  </svg>
)

export default function Industrial() {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('All')
  const [rfq, setRfq] = useState({ 'GR-210': 50 })
  const list = parts.filter((p) => (cat === 'All' || p.cat === cat) && (p.code + p.n + p.mat).toLowerCase().includes(q.trim().toLowerCase()))
  const items = parts.filter((p) => rfq[p.code])
  const set = (c, v) => setRfq((r) => { const x = { ...r }; if (v > 0) x[c] = v; else delete x[c]; return x })
  const lead = Math.max(0, ...items.map((p) => p.days))
  return (
    <div className="site industrial">
      <Nav brand="Ferrocast" links={[['parts', 'Products'], ['plant', 'Plant'], ['process', 'How we work'], ['faq', 'Questions']]} cta={['quote', `Quotation list (${items.length})`]} />
      <div className="top">
        <div className="pic"><IndustrialArt /></div>
        <div className="plate"><h1>Gears, castings and shafts, made to your drawing</h1><button className="btn" onClick={() => go('parts')}>Browse products</button></div>
      </div>

      <section className="sec" id="parts">
        <h2>Product catalogue</h2>
        <div className="tools"><input id="parts-q" type="search" className="ctl" aria-label="Search products" placeholder="Search by name, code or material" value={q} onChange={(e) => setQ(e.target.value)} />
          <Pick label="Category" options={['All', 'Gears', 'Castings', 'Shafts', 'Fabrication']} value={cat} onChange={setCat} /></div>
        <ul className="parts">
          {list.map((p) => (
            <li key={p.code}>
              <Draw d={p.d} />
              <div><b>{p.code}</b><h3>{p.n}</h3></div>
              <p><span>Material</span>{p.mat}</p><p><span>Range</span>{p.range}</p><p><span>Minimum</span>{p.moq} pcs</p><p><span>Lead time</span>{p.days} days</p>
              <button className="btn" aria-pressed={!!rfq[p.code]} onClick={() => set(p.code, rfq[p.code] ? 0 : p.moq)}>{rfq[p.code] ? 'Remove' : 'Add to list'}</button>
            </li>
          ))}
          {!list.length && <li className="nil">No product matches that search. Send us the drawing with your quotation request instead.</li>}
        </ul>
      </section>

      <section className="sec quote" id="quote">
        <div>
          <h2>Quotation list</h2>
          {items.length ? items.map((p) => (
            <div className="row" key={p.code}>
              <label htmlFor={'q-' + p.code}>{p.code} {p.n}</label>
              <input id={'q-' + p.code} className="ctl" type="number" min="1" value={rfq[p.code]} onChange={(e) => set(p.code, Math.max(1, +e.target.value || 1))} />
              <button onClick={() => set(p.code, 0)}>Remove</button>
              {rfq[p.code] < p.moq && <span className="err">The minimum for this part is {p.moq}.</span>}
            </div>
          )) : <p>Your list is empty. Add products from the catalogue above.</p>}
          {lead > 0 && <p className="lead">Longest lead time on this list: {lead} days</p>}
        </div>
        <Form
          site="Ferrocast Engineering" type="Quotation request" button="Request quotation"
          extra={{ Items: items.map((p) => `${p.code} × ${rfq[p.code]}`).join(', ') || 'None listed' }}
          fields={[...PERSON, { n: 'co', l: 'Company' }, { n: 'city', l: 'Delivery city' }, { n: 'note', l: 'Tolerance, finish or drawing number', t: 'textarea', opt: true }]}
          done={(v) => <h3>Request received from {v.co}.</h3>}
        />
      </section>

      <section className="sec" id="plant">
        <h2>The plant</h2>
        <dl className="nums">{[['14,000 sq m', 'covered shop floor'], ['320 tonnes', 'castings a month'], ['46', 'CNC machines'], ['2', 'induction furnaces']].map(([a, b]) => <div key={a}><dt>{b}</dt><dd>{a}</dd></div>)}</dl>
        <p>Foundry, machining, heat treatment and inspection stand under one roof, so a part does not leave the site between melting and packing.</p>
      </section>

      <section className="sec dark" id="process">
        <h2>From drawing to dispatch</h2>
        <ol>{[['Drawing review', 'Engineers check tolerances and material, 2 days'], ['Quotation', 'Price, tooling cost and schedule'], ['Sample', 'First piece with a full dimension report'], ['Production', 'Checks at every stage, batch numbers on each part'], ['Dispatch', 'Rust protection, crates and test certificates']].map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
      </section>

      <section className="sec" id="faq"><h2>Buyers ask</h2><Faq items={[['Can you work from a sample part?', 'Yes. We measure it, prepare a drawing and send it to you for approval first.'], ['Do you supply test certificates?', 'Material and hardness certificates come with every batch.'], ['Who owns the pattern and tooling?', 'You do, once the tooling invoice is paid. We store it free for three years.']]} /></section>
      <Foot name="Ferrocast Engineering" lines={['Plot 48, Industrial Estate, Phase 2', '0422 555 0163', 'sales@ferrocast.example']} />
    </div>
  )
}
