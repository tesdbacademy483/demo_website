import { useState } from 'react'
import './realestate.css'
import { HomesArt } from '../art1.jsx'
import { Nav, Form, Faq, Foot, Pick, Range, PERSON, lakh, inr, emi, go } from '../../lib.jsx'

const homes = [
  { n: 'Banyan Court 4B', kind: 'Apartment', area: 'Lakeview', beds: 2, sq: 1080, p: 72e5, ready: 'Ready now', c: ['#c64f36', '#9f3522'], f: 4 },
  { n: 'Banyan Court 9A', kind: 'Apartment', area: 'Lakeview', beds: 3, sq: 1520, p: 108e5, ready: 'Ready now', c: ['#c64f36', '#9f3522'], f: 6 },
  { n: 'Terrace House 12', kind: 'House', area: 'Old Town', beds: 4, sq: 2350, p: 195e5, ready: 'Ready now', c: ['#f0c66a', '#cf9d3a'], f: 2 },
  { n: 'Pepper Lane 7', kind: 'House', area: 'Green Park', beds: 3, sq: 1780, p: 142e5, ready: 'From June', c: ['#6e93a8', '#4a6e83'], f: 2 },
  { n: 'Station Square 2C', kind: 'Apartment', area: 'Old Town', beds: 1, sq: 620, p: 41e5, ready: 'Ready now', c: ['#8c6aa0', '#6a4a7d'], f: 5 },
  { n: 'Orchard Plot 31', kind: 'Plot', area: 'Green Park', beds: 0, sq: 2400, p: 66e5, ready: 'Ready to register', c: ['#7a9a55', '#5c7a3c'], f: 0 },
  { n: 'Harbour Heights 14D', kind: 'Apartment', area: 'Harbour', beds: 3, sq: 1690, p: 176e5, ready: 'From December', c: ['#2f7f8a', '#1f5c66'], f: 7 },
  { n: 'Orchard Villa 5', kind: 'House', area: 'Green Park', beds: 5, sq: 3900, p: 340e5, ready: 'Ready now', c: ['#f3e2d6', '#d9bfae'], f: 2 },
]
const Pic = ({ h: { c: [a, b], f, kind } }) => (
  <svg viewBox="0 0 320 220" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <rect width="320" height="220" fill="#ffe9dd" /><circle cx="256" cy="50" r="24" fill="#fff" /><rect y="190" width="320" height="30" fill="#6f9a4c" />
    {kind === 'Plot' ? <><path d="M20 190 90 120h140l70 70z" fill={a} /><path d="M90 120h140l70 70H20z" fill="none" stroke="#fff" strokeWidth="4" strokeDasharray="10 7" /><path d="M160 150V84" stroke="#4a130c" strokeWidth="5" /><rect x="122" y="62" width="76" height="34" fill="#4a130c" /><text x="160" y="85" textAnchor="middle" fill="#fff" fontSize="17">2,400</text></>
      : kind === 'House' ? <><rect x="60" y="96" width="200" height="94" fill={a} /><rect x="200" y="96" width="60" height="94" fill={b} /><path d="M44 98 110 46h110l56 52z" fill="#4a130c" /><rect x="82" y="116" width="40" height="34" fill="#cdeaf2" /><rect x="142" y="126" width="34" height="64" fill="#4a130c" /><rect x="212" y="116" width="34" height="34" fill="#ffe9b0" /></>
        : <><rect x="90" y={190 - f * 24} width="140" height={f * 24} fill={a} /><rect x="198" y={190 - f * 24} width="32" height={f * 24} fill={b} /><rect x="84" y={184 - f * 24} width="152" height="8" fill="#4a130c" />{Array.from({ length: f * 3 }, (_, i) => <rect key={i} x={102 + (i % 3) * 32} y={196 - f * 24 + Math.floor(i / 3) * 24} width="20" height="13" fill={i % 4 ? '#ffe9b0' : '#cdeaf2'} />)}</>}
    <circle cx="40" cy="164" r="24" fill="#5d8a40" /><path d="M38 176h4v18h-4z" fill="#4a130c" />
  </svg>
)

export default function RealEstate() {
  const [kind, setKind] = useState('All')
  const [area, setArea] = useState('Anywhere')
  const [max, setMax] = useState(200)
  const [beds, setBeds] = useState(0)
  const [home, setHome] = useState(homes[1])
  const [down, setDown] = useState(20)
  const [rate, setRate] = useState(8.5)
  const [yrs, setYrs] = useState(20)
  const list = homes.filter((h) => (kind === 'All' || h.kind === kind) && (area === 'Anywhere' || h.area === area) && h.p <= max * 1e5 && (h.beds >= beds || h.kind === 'Plot' && !beds))
  const loan = home.p * (1 - down / 100), m = emi(loan, rate, yrs)
  return (
    <div className="site homes">
      <Nav brand="Brickline Homes" links={[['list', 'Homes'], ['emi', 'EMI calculator'], ['sell', 'Buying steps'], ['faq', 'Questions']]} cta={['visit', 'Book a visit']} />
      <div className="top"><h1>Homes you can walk to school, work and dinner from</h1><div className="pic"><HomesArt /></div></div>

      <div className="search sec" role="search">
        <Pick label="Type of home" options={[['All', 'All types'], 'Apartment', 'House', 'Plot']} value={kind} onChange={setKind} />
        <div className="field"><label htmlFor="area">Area</label><select id="area" value={area} onChange={(e) => setArea(e.target.value)}>{['Anywhere', 'Lakeview', 'Old Town', 'Green Park', 'Harbour'].map((a) => <option key={a}>{a}</option>)}</select></div>
        <div className="field"><label htmlFor="beds">Bedrooms</label><select id="beds" value={beds} onChange={(e) => setBeds(+e.target.value)}><option value="0">Any</option>{[1, 2, 3, 4].map((b) => <option key={b} value={b}>{b} or more</option>)}</select></div>
        <Range id="max" label="Price up to" out={lakh(max * 1e5)} min={40} max={350} step={5} value={max} onChange={setMax} />
      </div>

      <section className="sec" id="list">
        <h2 aria-live="polite">{list.length} {list.length === 1 ? 'property' : 'properties'} for you</h2>
        {!list.length && <p>Nothing fits yet. Raise the price or choose “Anywhere”.</p>}
        <ul className="list">
          {list.map((h) => (
            <li key={h.n} className={home === h ? 'on' : ''}>
              <Pic h={h} />
              <div><b>{lakh(h.p)}</b><h3>{h.n}</h3><p>{h.kind} in {h.area}. {h.beds ? `${h.beds} bedroom${h.beds > 1 ? 's' : ''}, ` : ''}{h.sq.toLocaleString('en-IN')} sq ft. {h.ready}.</p>
                <button onClick={() => { setHome(h); go('emi') }}>See monthly cost</button><button onClick={() => { setHome(h); go('visit') }}>Book a visit</button></div>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec emi" id="emi">
        <div>
          <h2>Monthly cost of {home.n}</h2>
          <Range id="down" label="You pay first" out={`${down}%, ${lakh(home.p * down / 100)}`} min={10} max={80} step={5} value={down} onChange={setDown} />
          <Range id="rate" label="Interest rate" out={rate + '%'} min={6} max={14} step={0.1} value={rate} onChange={setRate} />
          <Range id="yrs" label="Loan length" out={yrs + ' years'} min={5} max={30} value={yrs} onChange={setYrs} />
        </div>
        <div className="pay" aria-live="polite"><p>EMI</p><b>{inr(m)}</b><p>a month on a loan of {lakh(loan)}</p>
          <div className="bar"><span style={{ width: (loan / (m * yrs * 12)) * 100 + '%' }}></span></div><p className="key"><span>Loan {lakh(loan)}</span><span>Interest {lakh(m * yrs * 12 - loan)}</span></p><small>An estimate. Your bank decides the final rate.</small></div>
      </section>

      <section className="sec" id="sell"><h2>How buying works</h2><ol className="buy">{[['Visit', 'See up to four homes in one trip.'], ['Check papers', 'We share title, approvals and tax receipts before you pay.'], ['Reserve', 'A small token holds the home for 15 days.'], ['Register', 'We go with you to the registrar’s office.']].map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol></section>

      <section className="sec visit" id="visit">
        <div><h2>Visit {home.n}</h2><p>{home.kind} in {home.area}, {lakh(home.p)}. An agent meets you at the gate and stays as long as you like.</p><div id="faq"><Faq items={[['Do buyers pay a fee?', 'No. The seller pays our fee.'], ['Can you help with a loan?', 'We send your papers to three banks and compare their offers with you.'], ['Can I list my own home?', 'Yes. Send an enquiry and we visit within two days.']]} /></div></div>
        <Form site="Brickline Homes" type="Site visit" button="Book the visit" extra={{ Property: home.n, Price: lakh(home.p) }} fields={[...PERSON, { n: 'date', l: 'Date', t: 'date' }, { n: 'time', l: 'Time', t: 'select', o: ['Morning', 'Afternoon', 'Evening'] }]} done={() => <h3>We’ll meet you at {home.n}.</h3>} />
      </section>
      <Foot name="Brickline Homes" lines={['3 Market Street, Old Town', '022 555 0154', 'homes@brickline.example']} />
    </div>
  )
}
