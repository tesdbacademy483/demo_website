import { useState, useSyncExternalStore } from 'react'
import { Menu, X } from 'lucide-react'

export const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN')
export const lakh = (n) =>
  n >= 1e7 ? `₹${+(n / 1e7).toFixed(2)} crore` : n >= 1e5 ? `₹${+(n / 1e5).toFixed(2)} lakh` : inr(n)

/* Local calendar date as yyyy-mm-dd, n days from today */
export const day = (n = 0) => {
  const d = new Date()
  d.setDate(d.getDate() + n)
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-')
}
export const niceDate = (s) =>
  new Date(s + 'T00:00').toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })

/* Monthly instalment on a loan */
export const emi = (p, rate, years) => {
  const r = rate / 1200, n = years * 12
  return r ? (p * r * (1 + r) ** n) / ((1 + r) ** n - 1) : p / n
}

export const go = (id) => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById(id)?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' })
}

/* ---------- Enquiries, kept in this browser only ---------- */
const KEY = 'cloudrtech-leads'
let leads = []
try { leads = JSON.parse(localStorage.getItem(KEY)) || [] } catch { /* storage blocked: keep in memory */ }
const subs = new Set()
const setLeads = (next) => {
  leads = next
  try { localStorage.setItem(KEY, JSON.stringify(leads)) } catch { /* as above */ }
  subs.forEach((f) => f())
}
export const useLeads = () => useSyncExternalStore((f) => (subs.add(f), () => subs.delete(f)), () => leads)
export const saveLead = (site, type, data) => {
  const ref = 'CRT-' + Math.random().toString(36).slice(2, 7).toUpperCase()
  setLeads([{ ref, site, type, data, at: Date.now(), status: 'New' }, ...leads])
  return ref
}
export const setStatus = (ref, status) => setLeads(leads.map((l) => (l.ref === ref ? { ...l, status } : l)))
export const removeLead = (ref) => setLeads(leads.filter((l) => l.ref !== ref))

/* ---------- One form engine; each demo styles it differently ---------- */
export const drafts = {}

/* fields: { n: name, l: label, t: text|tel|email|date|number|select|textarea, o: options, v: default, opt: optional, wide } */
export function Form({ site, type, fields, button, extra, done, onSent, className = '' }) {
  const id = `${site}-${type}`.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  const first = () => Object.fromEntries(fields.map((f) => [f.n, f.v ?? (f.t === 'select' ? f.o[0] : '')]))
  const [vals, setVals] = useState(() => ({ ...first(), ...drafts[id] }))
  const [errs, setErrs] = useState({})
  const [sent, setSent] = useState(null)

  const change = (n, v) => {
    const next = { ...vals, [n]: v }
    drafts[id] = next
    setVals(next)
    if (errs[n]) setErrs({ ...errs, [n]: '' })
  }
  const submit = (e) => {
    e.preventDefault()
    const bad = {}
    for (const f of fields) {
      const v = String(vals[f.n] ?? '').trim()
      if (!v) { if (!f.opt) bad[f.n] = `Enter ${f.l.toLowerCase()}` }
      else if (f.t === 'tel' && v.replace(/\D/g, '').length < 10) bad[f.n] = 'Enter a 10-digit phone number'
      else if (f.t === 'email' && !/^\S+@\S+\.\S+$/.test(v)) bad[f.n] = 'Enter an email like name@site.com'
      else if (f.t === 'date' && v < (f.min ?? day())) bad[f.n] = 'Choose today or a later date'
    }
    setErrs(bad)
    const firstBad = Object.keys(bad)[0]
    if (firstBad) return document.getElementById(`${id}-${firstBad}`)?.focus()
    const data = Object.fromEntries(fields.map((f) => [f.l, vals[f.n]]).filter(([, v]) => v !== ''))
    const ref = saveLead(site, type, { ...data, ...(typeof extra === 'function' ? extra(vals) : extra) })
    delete drafts[id]
    setSent({ ref, vals })
    setVals(first())
    onSent?.()
  }

  if (sent)
    return (
      <div className={`sent ${className}`} role="status">
        {done ? done(sent.vals, sent.ref) : <h3>Thank you, {sent.vals.name}. We have your request.</h3>}
        <p>Reference {sent.ref}. This is a demo, so nothing has been booked or sent. You can see it in the <a href="#inbox">demo inbox</a>.</p>
        <button type="button" className="btn" onClick={() => setSent(null)}>Fill it in again</button>
      </div>
    )

  return (
    <form className={`form ${className}`} onSubmit={submit} noValidate>
      {fields.map((f) => {
        const p = {
          id: `${id}-${f.n}`, name: f.n, value: vals[f.n],
          onChange: (e) => change(f.n, e.target.value),
          'aria-invalid': !!errs[f.n], 'aria-describedby': errs[f.n] ? `${id}-${f.n}-err` : undefined,
        }
        return (
          <div key={f.n} className={f.wide || f.t === 'textarea' ? 'field wide' : 'field'}>
            <label htmlFor={p.id}>{f.l}{f.opt && ' (optional)'}</label>
            {f.t === 'select' ? <select {...p}>{f.o.map((o) => <option key={o}>{o}</option>)}</select>
              : f.t === 'textarea' ? <textarea rows="3" {...p} />
              : <input type={f.t || 'text'} min={f.t === 'date' ? day() : f.min} {...p} />}
            {errs[f.n] && <span className="err" id={`${id}-${f.n}-err`}>{errs[f.n]}</span>}
          </div>
        )
      })}
      <button className="btn wide">{button}</button>
    </form>
  )
}

export const PERSON = [{ n: 'name', l: 'Your name' }, { n: 'phone', l: 'Phone', t: 'tel' }]

/* ---------- Small shared parts ---------- */
export function Nav({ brand, links, cta, className = '' }) {
  const [open, setOpen] = useState(false)
  const to = (id) => (setOpen(false), go(id))
  return (
    <header className={`nav ${className} ${open ? 'open' : ''}`}>
      <button className="brand" onClick={() => window.scrollTo(0, 0)}>{brand}</button>
      <button className="burger" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
      <nav aria-label="Demo website">
        {links.map(([id, label]) => <button key={id} onClick={() => to(id)}>{label}</button>)}
        {cta && <button className="btn" onClick={() => to(cta[0])}>{cta[1]}</button>}
      </nav>
    </header>
  )
}

export const Faq = ({ items }) => (
  <div className="faq">
    {items.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
  </div>
)

export const Pick = ({ label, options, value, onChange, className = '' }) => (
  <div className={`pick ${className}`} role="group" aria-label={label}>
    {options.map((o) => {
      const [v, text] = Array.isArray(o) ? o : [o, o]
      return <button key={v} type="button" aria-pressed={v === value} onClick={() => onChange(v)}>{text}</button>
    })}
  </div>
)

export const Range = ({ id, label, out, ...p }) => (
  <div className="range">
    <label htmlFor={id}>{label}<output>{out}</output></label>
    <input id={id} type="range" {...p} onChange={(e) => p.onChange(+e.target.value)} />
  </div>
)

export const Foot = ({ name, lines, children }) => (
  <footer className="foot sec">
    <strong>{name}</strong>
    {lines.map((l) => <span key={l}>{l}</span>)}
    {children}
    <span>Sample business created by CloudRTech. Names, prices and details are examples.</span>
  </footer>
)
