import { useState } from 'react'
import './main-site.css'
import { company } from '../data/company.js'
import { industries, groups, fields } from '../data/industries.js'
import { arts } from '../data/arts.js'
import Street from '../components/Street.jsx'
import { Form, Pick } from '../lib.jsx'

export const Cloud = () => (
  <svg viewBox="0 0 32 22" width="38" aria-hidden="true"><path d="M7 21a6 6 0 0 1 0-12A9 9 0 0 1 24 7a7 7 0 0 1 1 14z" fill="currentColor" /></svg>
)

export function MainNav() {
  return (
    <header className="topnav">
      <a className="logo" href="#home"><Cloud />{company.name}</a>
      <nav aria-label="Main">
        <a href="#demos">Demos</a><a href="#fields">Industries</a><a href="#services">Services</a><a href="#inbox">Demo inbox</a>
        <a className="btn" href="#contact">Contact us</a>
      </nav>
    </header>
  )
}

const services = [
  ['Business websites', 'Pages for your company, services, gallery, careers and contact, sized for phone and desktop.'],
  ['Booking and enquiry systems', 'Rooms, tables, appointments, classes and site visits, with every request in one list.'],
  ['Online stores', 'Catalogue, cart, checkout, payment gateway and order tracking.'],
  ['Admin panels', 'Your team updates content, prices and customer records without calling a developer.'],
  ['Custom software', 'Web applications built around the way your business already works.'],
  ['Hosting and support', 'Domain, SSL, server setup, backups and updates after launch.'],
]
const steps = [
  ['Pick a demo', 'Choose the one closest to your business and try it.'],
  ['Tell us what changes', 'Your name, colours, photos, pages and features.'],
  ['Review your version', 'See it on a private link and send corrections.'],
  ['Go live', 'We connect your domain and hand over the admin access.'],
]

export function MainFoot() {
  const c = company
  return (
    <footer className="mainfoot sec">
      <a className="logo" href="#home"><Cloud />{c.name}</a>
      <p>Websites, booking systems and business software.</p>
      <p>{[c.address, c.phone, c.email].filter(Boolean).map((x) => <span key={x}>{x}</span>)}</p>
      <p>All fifteen businesses shown here are samples made by {c.name}.</p>
    </footer>
  )
}

export default function Home() {
  const [q, setQ] = useState('')
  const [group, setGroup] = useState('All')
  const words = q.trim().toLowerCase()
  const related = (d) => fields.flatMap(([, list]) => list).filter(([, s]) => s === d.slug).map(([n]) => n).join(' ')
  const found = industries.filter((d) =>
    (group === 'All' || d.group === group) && [d.name, d.brand, d.group, related(d), ...d.does].join(' ').toLowerCase().includes(words))

  let want = ''
  try { want = sessionStorage.getItem('want') || '' } catch { /* optional */ }

  return (
    <div className="site main" id="home">
      <div className="hero">
        <MainNav />
        <div className="intro">
          <h1>See your business website before you order it</h1>
          <p>{company.name} builds websites and software for every kind of business. Walk down the street, click a building and try a working demo.</p>
        </div>
        <Street />
      </div>

      <section className="sec" id="demos">
        <h2>Fifteen demos, fifteen different designs</h2>
        <div className="find">
          <input id="demo-search" className="ctl" type="search" aria-label="Search demos" placeholder="Search: clinic, clothing, booking" value={q} onChange={(e) => setQ(e.target.value)} />
          <Pick label="Filter by sector" options={groups} value={group} onChange={setGroup} />
        </div>
        <ul className="tiles" aria-live="polite">
          {found.map((d) => {
            const Art = arts[d.slug]
            return (
              <li key={d.slug}>
                <a href={'#' + d.slug} style={{ background: d.bg, color: d.ink }}>
                  <div className="shot"><Art /></div>
                  <h3 style={{ fontFamily: `${d.font}, sans-serif` }}>{d.brand}</h3>
                  <strong>{d.name}</strong>
                  <p>{d.does.join('. ')}.</p>
                </a>
              </li>
            )
          })}
        </ul>
        {!found.length && (
          <p className="none">No demo matches “{q}”. <button onClick={() => { setQ(''); setGroup('All') }}>Show all demos</button> or <a href="#contact">tell us what you need</a>.</p>
        )}
      </section>

      <section className="sec yellow" id="fields">
        <h2>Sixty kinds of business we can build for</h2>
        <p>Choose yours to open the closest demo.</p>
        <div className="kinds">
          {fields.map(([name, list]) => (
            <div key={name}><h3>{name}</h3><ul>{list.map(([n, s]) => <li key={n}><a href={'#' + s}>{n}</a></li>)}</ul></div>
          ))}
        </div>
      </section>

      <section className="sec" id="services">
        <h2>What we make</h2>
        <dl className="svc">{services.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
      </section>

      <section className="sec blue" id="process">
        <h2>From demo to your own website</h2>
        <ol className="path">{steps.map(([t, d], i) => <li key={t}><b>{i + 1}</b><h3>{t}</h3><p>{d}</p></li>)}</ol>
      </section>

      <section className="sec ask" id="contact">
        <div>
          <h2>Ask for your website</h2>
          <p>Tell us about your business and which demo you liked. We reply with questions, a plan and a price.</p>
          <p>{company.phone && <a href={`tel:${company.phone}`}>{company.phone}</a>} {company.email && <a href={`mailto:${company.email}`}>{company.email}</a>} {company.whatsapp && <a href={`https://wa.me/${company.whatsapp}`}>WhatsApp</a>}</p>
          <Cloud />
        </div>
        <Form
          key={want} site="CloudRTech" type="Website enquiry" button="Send enquiry"
          fields={[
            { n: 'name', l: 'Your name' }, { n: 'biz', l: 'Business name', opt: true },
            { n: 'phone', l: 'Phone', t: 'tel' }, { n: 'email', l: 'Email', t: 'email', opt: true },
            { n: 'demo', l: 'Demo you liked', t: 'select', o: ['Not sure yet', ...industries.map((d) => d.name)], v: want || 'Not sure yet', wide: true },
            { n: 'msg', l: 'What do you need', t: 'textarea' },
          ]}
        />
      </section>
      <MainFoot />
    </div>
  )
}
