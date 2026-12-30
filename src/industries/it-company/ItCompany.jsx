import { useState } from 'react'
import './it.css'
import { Nav, Form, Faq, Foot, Pick, Range, PERSON, lakh, go } from '../../lib.jsx'

const layers = [
  { id: 'screen', n: 'What people see', c: '#ffffff', a: '#d9d6f5', b: '#b9b4ea', tech: ['React', 'Flutter', 'Tailwind CSS'], t: 'Web and mobile screens for customers and staff. We test them with real users before we write the rest.' },
  { id: 'logic', n: 'Business rules', c: '#8fd8ff', a: '#5cb4e8', b: '#3f93cc', tech: ['Django REST Framework', 'Node.js', 'Celery'], t: 'Orders, approvals, invoices and permissions. Each rule has its own automatic test.' },
  { id: 'data', n: 'Your data', c: '#ff7ac6', a: '#dd5ba6', b: '#b93f86', tech: ['PostgreSQL', 'Redis', 'Elasticsearch'], t: 'Records, search and reports, with a backup every hour and a restore drill every month.' },
  { id: 'cloud', n: 'Where it runs', c: '#5145ec', a: '#3a2fc4', b: '#2c2399', tech: ['AWS', 'Docker', 'Nginx'], t: 'Servers that grow with traffic, and alerts that reach an engineer before they reach you.' },
]
const kinds = { 'Business website': [2, 60000], 'Web application': [8, 420000], 'Mobile app': [10, 560000], 'ERP or CRM': [14, 850000] }
const adds = { 'Online payments': [1, 45000], 'Admin dashboard': [2, 90000], 'Tamil, Hindi and English': [1, 35000], 'Reports and exports': [1, 50000], 'AI assistant': [3, 160000], 'Connect to Tally or SAP': [3, 180000] }

export default function ItCompany() {
  const [lay, setLay] = useState('logic')
  const [kind, setKind] = useState('Web application')
  const [on, setOn] = useState(['Admin dashboard', 'Online payments'])
  const [users, setUsers] = useState(100)
  const L = layers.find((l) => l.id === lay)
  const weeks = kinds[kind][0] + on.reduce((s, a) => s + adds[a][0], 0) + (users > 500 ? 2 : 0)
  const cost = (kinds[kind][1] + on.reduce((s, a) => s + adds[a][1], 0)) * (1 + users / 5000)
  return (
    <div className="site it">
      <Nav brand="Stackwell" links={[['estimate', 'Estimate'], ['services', 'Services'], ['work', 'Projects'], ['faq', 'Questions']]} cta={['brief', 'Start a project']} />
      <div className="top sec">
        <div>
          <h1>Software, taken apart so you can see it</h1>
          <p>Every system we build has four layers. Tap one.</p>
          <div className="info" aria-live="polite"><h2>{L.n}</h2><p>{L.t}</p><ul>{L.tech.map((t) => <li key={t}>{t}</li>)}</ul></div>
          <Pick label="Layer" options={layers.map((l) => [l.id, l.n])} value={lay} onChange={setLay} />
        </div>
        <svg viewBox="0 0 700 720" role="img" aria-label="Four stacked layers: screens, business rules, data and cloud">
          {[...layers].reverse().map((l, k) => {
            const i = 3 - k, up = l.id === lay
            return (
              <g key={l.id} className="lay" style={{ transform: `translate(${up ? 0 : 0}px, ${130 + i * 145 - (up ? 22 : 0)}px)` }} onClick={() => setLay(l.id)}>
                <path d="M350-120 670 10 350 140 30 10z" fill={l.c} /><path d="M30 10l320 130v46L30 56z" fill={l.a} /><path d="M670 10 350 140v46L670 56z" fill={l.b} />
                {l.id === 'screen' && <><path d="M170-6 350-80 530-6 350 68z" fill="#1b1464" /><path d="M230-6l70-29M270 12l110-45M310 28l70-29" stroke="#8fd8ff" strokeWidth="12" /></>}
                {l.id === 'logic' && <><path d="M150 10l70-28 70 28-70 28zM410 10l70-28 70 28-70 28zM280-50l70-28 70 28-70 28zM280 66l70-28 70 28-70 28z" fill="#1b1464" /><path d="M260-6l50-24M440-6l-50-24M260 28l50 20M440 28l-50 20" stroke="#1b1464" strokeWidth="6" /></>}
                {l.id === 'data' && [200, 350, 500].map((x) => <g key={x} fill="#1b1464"><path d={`M${x - 46}-20v34a46 19 0 0 0 92 0v-34z`} /><ellipse cx={x} cy="-20" rx="46" ry="19" fill="#ffc2e4" /></g>)}
                {l.id === 'cloud' && [190, 350, 510].map((x) => <path key={x} d={`M${x}-26l60 24v26l-60 24-60-24v-26z`} fill="#8fd8ff" />)}
                {up && <path d="M350-120 670 10 350 140 30 10z" fill="none" stroke="#fff" strokeWidth="6" />}
              </g>
            )
          })}
        </svg>
      </div>

      <section className="sec est" id="estimate">
        <div>
          <h2>Estimate your project</h2>
          <h3>What are you building?</h3><Pick label="Project type" options={Object.keys(kinds)} value={kind} onChange={setKind} />
          <h3>What should it include?</h3>
          <div className="pick">{Object.keys(adds).map((a) => <button key={a} aria-pressed={on.includes(a)} onClick={() => setOn(on.includes(a) ? on.filter((x) => x !== a) : [...on, a])}>{a}</button>)}</div>
          <br /><Range id="it-users" label="People using it at once" out={users} min={20} max={2000} step={20} value={users} onChange={setUsers} />
        </div>
        <div className="out" aria-live="polite">
          <p>About</p><b>{lakh(cost * 0.9)} to {lakh(cost * 1.2)}</b><p>in {weeks} to {weeks + 3} weeks</p>
          <ul>{[['Plan and design', 0.25], ['Build', 0.5], ['Test and launch', 0.25]].map(([n, p]) => <li key={n} style={{ flexGrow: p }}>{n}<span>{Math.max(1, Math.round(weeks * p))} wk</span></li>)}</ul>
          <button className="btn" onClick={() => go('brief')}>Send this estimate</button>
        </div>
      </section>

      <section className="sec" id="services">
        <h2>Services</h2>
        <dl className="svc">{[['Product design', 'Research, wireframes and a clickable version before any code.'], ['Web applications', 'Portals, dashboards and internal tools.'], ['Mobile apps', 'One codebase for Android and iPhone.'], ['Cloud and DevOps', 'Move to AWS, cut hosting bills, release without downtime.'], ['Data and AI', 'Forecasts, document reading and chat assistants on your own data.'], ['Care plan', 'Security updates, monitoring and a named engineer.']].map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
      </section>

      <section className="sec pink" id="work">
        <h2>The kind of projects we take</h2>
        <div className="work">{[['Warehouse stock app', 'Scan, count and transfer stock on a phone, even without signal.', 'Flutter, Django, PostgreSQL'], ['Clinic queue system', 'Patients see their place in line on their phone.', 'React, Node.js, Redis'], ['Dealer ordering portal', 'Orders from 200 dealers arrive in one screen, with credit limits.', 'React, Django, AWS']].map(([t, d, s]) => <article key={t}><h3>{t}</h3><p>{d}</p><p>{s}</p></article>)}</div>
      </section>

      <section className="sec est" id="brief">
        <div id="faq"><h2>Before we start</h2><Faq items={[['Who owns the code?', 'You do. It sits in your repository from the first week.'], ['How do we follow progress?', 'A working version on a private link every Friday, and one call a week.'], ['Can you take over an existing system?', 'Yes, after a two-week review that tells you what is safe, slow or risky.']]} /></div>
        <Form
          site="Stackwell" type="Project brief" button="Send project brief"
          extra={{ Project: kind, Includes: on.join(', ') || 'Basics', Estimate: `${lakh(cost * 0.9)} to ${lakh(cost * 1.2)}` }}
          fields={[...PERSON, { n: 'email', l: 'Work email', t: 'email', wide: true }, { n: 'msg', l: 'What problem should it solve', t: 'textarea' }]}
        />
      </section>
      <Foot name="Stackwell" lines={['4th floor, Tech Park Road', '080 555 0129', 'hello@stackwell.example']} />
    </div>
  )
}
