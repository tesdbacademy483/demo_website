import { useState } from 'react'
import './agency.css'
import { AgencyArt } from '../art2.jsx'
import { Nav, Form, Faq, Foot, Pick, PERSON, inr, lakh, go } from '../../lib.jsx'

const work = [
  { n: 'Chai that talks back', k: 'Social', t: 'A tea stall chain with a cup that answers comments.', bg: '#0fae7a', a: '#ffd23f', b: '#5b0b4a', d: 'cup' },
  { n: 'The slow sale', k: 'Advertising', t: 'A furniture shop that raised its discount one percent a day.', bg: '#d61f7a', a: '#fff', b: '#ffd23f', d: 'chair' },
  { n: 'Naming a fish', k: 'Branding', t: 'Name, label and box for a frozen seafood brand.', bg: '#ffd23f', a: '#d61f7a', b: '#0b7a55', d: 'fish' },
  { n: 'Find us on page one', k: 'Search', t: 'Forty plain-language guides for a dental clinic.', bg: '#5b0b4a', a: '#ff9a1f', b: '#fff', d: 'tooth' },
  { n: 'Bus stop recipes', k: 'Advertising', t: 'Posters with a dish you can cook before the next bus.', bg: '#ff6a2a', a: '#5b0b4a', b: '#ffd23f', d: 'pot' },
  { n: 'Twelve faces, one shop', k: 'Social', t: 'Short films about the tailors behind a clothing store.', bg: '#fff', a: '#d61f7a', b: '#0fae7a', d: 'reel' },
]
const Poster = ({ w: { bg, a, b, d } }) => (
  <svg viewBox="0 0 300 300" aria-hidden="true"><rect width="300" height="300" fill={bg} />
    {{ cup: <><path d="M80 110h130l-14 130H94z" fill={a} /><path d="M206 130h34q14 50-42 60" stroke={a} strokeWidth="14" fill="none" /><circle cx="122" cy="160" r="8" fill={b} /><circle cx="168" cy="160" r="8" fill={b} /><path d="M116 188h60q-6 30-30 30t-30-30z" fill={b} /><path d="M120 90q-16-24 0-42M160 90q-16-24 0-42" stroke={b} strokeWidth="9" fill="none" strokeLinecap="round" /></>, chair: <><path d="M90 50h120v110H90z" fill={a} /><path d="M74 150h152v36H74z" fill={b} /><path d="M86 186v76M214 186v76" stroke={a} strokeWidth="16" /><circle cx="124" cy="104" r="9" fill={bg} /><circle cx="176" cy="104" r="9" fill={bg} /></>, fish: <><path d="M40 150q80-90 170 0-90 90-170 0z" fill={a} /><path d="M200 150l66-56v112z" fill={a} /><circle cx="88" cy="140" r="12" fill="#fff" /><circle cx="88" cy="140" r="5" fill={b} /><path d="M124 116q22 34 0 68M150 112q24 38 0 76" stroke={b} strokeWidth="9" fill="none" /></>, tooth: <><path d="M84 70q66 24 132 0 40 60-8 110l-14 70q-18 8-22-20-22-50-44 0-4 28-22 20L92 180Q44 130 84 70z" fill={b} /><circle cx="214" cy="204" r="44" fill="none" stroke={a} strokeWidth="16" /><path d="M244 236l36 36" stroke={a} strokeWidth="20" strokeLinecap="round" /></>, pot: <><path d="M60 140h180v90q0 30-30 30H90q-30 0-30-30z" fill={a} /><rect x="46" y="118" width="208" height="24" rx="12" fill={b} /><path d="M30 170h34M236 170h34" stroke={b} strokeWidth="16" strokeLinecap="round" /><path d="M110 96q-20-30 4-56M190 96q-20-30 4-56M150 90q-20-24 0-44" stroke={b} strokeWidth="11" fill="none" strokeLinecap="round" /></>, reel: <><circle cx="150" cy="150" r="104" fill={a} />{[0, 72, 144, 216, 288].map((r) => <circle key={r} cx="150" cy="90" r="25" fill={b} transform={`rotate(${r} 150 150)`} />)}<circle cx="150" cy="150" r="16" fill="#fff" /></> }[d]}
  </svg>
)
const mix = [['Social media', 28000, '#d61f7a'], ['Search ads', 35000, '#0b7a55'], ['SEO', 22000, '#5b0b4a'], ['Short videos', 40000, '#c23c08'], ['Brand design', 60000, '#1746c9'], ['Email and WhatsApp', 15000, '#7a5000']]

export default function DigitalAgency() {
  const [k, setK] = useState('All')
  const [on, setOn] = useState(['Social media', 'Short videos'])
  const [mon, setMon] = useState(3)
  const cost = mix.filter(([n]) => on.includes(n)).reduce((s, [, p]) => s + p, 0)
  return (
    <div className="site mango">
      <div className="top"><AgencyArt /><Nav brand="Loud Mango" links={[['work', 'Work'], ['mix', 'Build a campaign'], ['about', 'Us'], ['faq', 'Questions']]} cta={['brief', 'Send a brief']} /><h1>Ads people read out to a friend</h1></div>

      <section className="sec" id="work">
        <h2>Work</h2>
        <p>Concept pieces made to show our range.</p>
        <Pick label="Type of work" options={['All', 'Social', 'Advertising', 'Branding', 'Search']} value={k} onChange={setK} />
        <ul className="wall">{work.filter((w) => k === 'All' || w.k === k).map((w) => <li key={w.n}><Poster w={w} /><h3>{w.n}</h3><p>{w.t}</p></li>)}</ul>
      </section>

      <section className="sec mix" id="mix">
        <h2>Build a campaign</h2><p>Drop in what you want. Take out what you don’t.</p>
        <div className="toys">{mix.map(([n, p, c]) => <button key={n} aria-pressed={on.includes(n)} style={{ '--c': c }} onClick={() => setOn(on.includes(n) ? on.filter((x) => x !== n) : [...on, n])}><b>{n}</b><span>{inr(p)} a month</span></button>)}</div>
        <div className="sumup"><div className="stack" aria-hidden="true">{mix.filter(([n]) => on.includes(n)).map(([n, p, c]) => <i key={n} style={{ background: c, flexGrow: p }} />)}</div>
          <Pick label="Campaign length" options={[[1, '1 month'], [3, '3 months'], [6, '6 months'], [12, '1 year']]} value={mon} onChange={setMon} />
          <p className="tot" aria-live="polite"><b>{cost ? lakh(cost * mon * (mon >= 6 ? 0.9 : 1)) : 'Pick something first'}</b>{cost > 0 && <span>{inr(cost)} a month for {mon} {mon > 1 ? 'months' : 'month'}{mon >= 6 && ', with 10% off'}</span>}</p>
          <button className="btn" onClick={() => go('brief')}>Use this in my brief</button></div>
      </section>

      <section className="sec pink" id="about"><h2>Eleven people, one long table, no account managers</h2><p>The person who has the idea is the person who answers your call. We test on a small budget first and spend the rest on what worked.</p></section>

      <section className="sec brief" id="brief">
        <div><h2>Send a brief</h2><p>In your campaign: <b>{on.join(', ') || 'nothing yet'}</b></p><div id="faq"><Faq items={[['How soon do we see something?', 'Three rough ideas within a week.'], ['Is the ad budget included?', 'No. You pay Google or Meta directly, and you own the accounts.'], ['Can you work in regional languages?', 'We write in Tamil, Hindi, Telugu and English.']]} /></div></div>
        <Form site="Loud Mango" type="Campaign brief" button="Send brief" extra={{ Campaign: on.join(', ') || 'Open', Length: `${mon} months`, Monthly: inr(cost) }} fields={[...PERSON, { n: 'biz', l: 'What do you sell', wide: true }, { n: 'msg', l: 'What should people do after seeing it', t: 'textarea' }]} done={(v) => <h3>Got it, {v.name}. Ideas are ripening.</h3>} />
      </section>
      <Foot name="Loud Mango" lines={['The Pickle Factory, 2nd floor', '040 555 0122', 'hey@loudmango.example']} />
    </div>
  )
}
