import { useState } from 'react'
import './main-site.css'
import { MainNav, MainFoot } from './Home.jsx'
import { industries } from '../data/industries.js'
import { useLeads, setStatus, removeLead, Pick } from '../lib.jsx'

const states = ['New', 'Contacted', 'Closed']
const when = (t) => new Date(t).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })

/* What the business owner sees: every form from every demo lands here */
export default function Inbox() {
  const leads = useLeads()
  const [show, setShow] = useState('All')
  const list = leads.filter((l) => show === 'All' || l.status === show)
  const n = (s) => leads.filter((l) => s === 'All' || l.status === s).length
  const slug = (site) => industries.find((d) => d.brand === site)?.slug || 'home'
  return (
    <div className="site main">
      <div className="hero slim"><MainNav /></div>
      <section className="sec inbox">
        <h1>Demo inbox</h1>
        <p>This is the owner’s side of a website. Every booking, order and enquiry you send in a demo appears here. It is saved only in this browser.</p>
        <Pick label="Filter by status" value={show} onChange={setShow} options={['All', ...states].map((s) => [s, `${s} (${n(s)})`])} />
        {!list.length && <p className="none">{leads.length ? 'Nothing with this status.' : <>No requests yet. <a href="#hotel">Request a room in the hotel demo</a> and come back.</>}</p>}
        <ul>
          {list.map((l) => (
            <li key={l.ref}>
              <div><h2>{l.type}</h2><a href={'#' + slug(l.site)}>{l.site}</a><p>{l.ref}, {when(l.at)}</p></div>
              <dl>{Object.entries(l.data).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{String(v)}</dd></div>)}</dl>
              <div className="act">
                <select id={'status-' + l.ref} className="ctl" aria-label={`Status of ${l.ref}`} value={l.status} onChange={(e) => setStatus(l.ref, e.target.value)}>
                  {states.map((s) => <option key={s}>{s}</option>)}
                </select>
                <button onClick={() => removeLead(l.ref)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <MainFoot />
    </div>
  )
}
