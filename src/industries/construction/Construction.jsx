import { useState } from 'react'
import './construction.css'
import { BuildArt } from '../art2.jsx'
import { Nav, Form, Faq, Foot, Pick, Range, PERSON, lakh } from '../../lib.jsx'

const stages = [[0, 'Survey and drawings', 'We measure the plot, test the soil and get approvals.'], [6, 'Foundation', 'Excavation, steel, concrete and seven days of curing before any load.'], [25, 'Frame', 'Columns, beams and slabs, one floor every 14 days.'], [66, 'Walls and finishing', 'Blockwork, plaster, wiring, plumbing, windows and paint.'], [98, 'Handover', 'You walk through with our checklist. We fix what you find, then hand over the keys.']]
const grade = { Basic: 1850, Standard: 2250, Premium: 3100 }
const work = [['Riverside Apartments', 'Residential', '48 flats, 7 floors', '22 months'], ['Cold store, Sector 9', 'Industrial', '60,000 sq ft, insulated', '11 months'], ['Primary school block', 'Public', '12 classrooms, 2 floors', '9 months'], ['Courtyard house', 'Residential', '3,400 sq ft', '13 months'], ['Showroom and offices', 'Commercial', '5 floors, glass front', '16 months'], ['Bus shelter network', 'Public', '35 shelters', '6 months']]

export default function Construction() {
  const [done, setDone] = useState(62)
  const [area, setArea] = useState(2400)
  const [fl, setFl] = useState(2)
  const [g, setG] = useState('Standard')
  const [kind, setKind] = useState('All')
  const st = [...stages].reverse().find(([p]) => done >= p)
  const cost = area * grade[g] * (1 + (fl - 1) * 0.03)
  const parts = [['Structure', 0.42, '#c5ccd6'], ['Finishing', 0.28, '#ffd23f'], ['Electrical and plumbing', 0.17, '#5cc3f2'], ['Labour and site', 0.13, '#ff8a5e']]
  return (
    <div className="site build">
      <Nav brand="PLINTH" links={[['cost', 'Cost estimate'], ['work', 'Projects'], ['about', 'Services'], ['faq', 'Questions']]} cta={['survey', 'Site survey']} />
      <div className="top">
        <h1>Drag to build it</h1>
        <div className="pic"><BuildArt done={done} /></div>
        <div className="ctl2"><div><label htmlFor="stage">{st[1]}<output>{done}%</output></label><input id="stage" type="range" min="0" max="100" value={done} onChange={(e) => setDone(+e.target.value)} /></div><p aria-live="polite">{st[2]}</p></div>
      </div>

      <section className="sec white" id="cost">
        <h2>What will it cost?</h2>
        <div className="cols">
          <div><Range id="barea" label="Built-up area" out={area.toLocaleString('en-IN') + ' sq ft'} min={600} max={12000} step={100} value={area} onChange={setArea} />
            <Range id="bfl" label="Floors" out={fl} min={1} max={6} value={fl} onChange={setFl} />
            <Pick label="Finish" options={Object.keys(grade)} value={g} onChange={setG} /></div>
          <div aria-live="polite"><b className="big">{lakh(cost)}</b><p>About {Math.round(5 + area / 700 + fl)} months to build. Sample rates, without land or approvals.</p>
            <ul className="split">{parts.map(([n, p, c]) => <li key={n}><span style={{ width: p * 200 + '%', background: c }}>{lakh(cost * p)}</span>{n}</li>)}</ul></div>
        </div>
      </section>

      <section className="sec" id="work">
        <h2>Projects</h2>
        <Pick label="Project type" options={['All', 'Residential', 'Commercial', 'Industrial', 'Public']} value={kind} onChange={setKind} />
        <ul className="proj">{work.filter((w) => kind === 'All' || w[1] === kind).map(([n, k, s, t]) => <li key={n}><svg viewBox="0 0 300 150" aria-hidden="true" fill="none" stroke="#cfe0ff" strokeWidth="2"><path d={['M30 140V30h240v110M30 57h240M30 84h240M30 111h240M110 30v110M190 30v110', 'M20 140V70l130-40 130 40v70M20 70h260M110 140V96h80v44', 'M20 140V60h260v80M20 100h260M60 60v80M100 60v80M140 60v80M180 60v80M220 60v80M150 60V24h30v16h-30', 'M20 140V80l70-40 70 40v60M160 140V70h120v70M190 92h30v24h-30M60 140v-36h30v36', 'M60 140V20h180v120M60 44h180M60 68h180M60 92h180M60 116h180M100 20l-30 120M160 20l-60 120M220 20l-80 120', 'M40 140V60M260 140V60M20 60q130-40 260 0M70 110h160M70 110v30M230 110v30'][work.findIndex((w) => w[0] === n)]} /><path d="M8 140h284" strokeWidth="4" /></svg><h3>{n}</h3><p>{k}. {s}. Built in {t}.</p></li>)}</ul>
      </section>

      <section className="sec yellow" id="about"><h2>What we take on</h2><div className="cols"><p>Homes, apartments, schools, warehouses and offices, from the first drawing to the last coat of paint. We also strengthen and extend old buildings.</p><p>One engineer stays on your site every working day. You get photographs and a cost sheet every Saturday, so the final bill holds no surprise.</p></div></section>

      <section className="sec" id="survey">
        <div className="cols"><div><h2>Request a site survey</h2><p>An engineer visits, measures and talks through what the plot allows. The visit is free within 40 km.</p><p className="sum">Your estimate: {area.toLocaleString('en-IN')} sq ft, {fl} floor{fl > 1 ? 's' : ''}, {g.toLowerCase()} finish, {lakh(cost)}</p></div>
          <Form site="Plinth Buildcon" type="Site survey" button="Request survey" extra={{ Estimate: `${area} sq ft, ${fl} floors, ${g}, ${lakh(cost)}` }} fields={[...PERSON, { n: 'place', l: 'Plot location', wide: true }, { n: 'date', l: 'Preferred date', t: 'date' }, { n: 'own', l: 'Plot', t: 'select', o: ['I own it', 'Buying soon', 'Renovation'] }]} /></div>
      </section>
      <section className="sec white" id="faq"><h2>Questions</h2><Faq items={[['How do payments work?', 'In stages. You pay after each stage is finished and checked, never before.'], ['Do you guarantee the structure?', 'Ten years on structure, one year on finishing and fittings.'], ['Can I bring my own architect?', 'Yes. We build from their drawings and join the weekly review.']]} /></section>
      <Foot name="Plinth Buildcon" lines={['Yard 5, Bypass Road', '0452 555 0159', 'site@plinth.example']} />
    </div>
  )
}
