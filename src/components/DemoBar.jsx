import { ArrowLeft, ArrowRight } from 'lucide-react'
import { industries } from '../data/industries.js'

/* Thin CloudRTech strip above every demo: back, switch demo, ask for this website */
export default function DemoBar({ demo }) {
  const i = industries.indexOf(demo)
  const at = (n) => industries[(i + n + industries.length) % industries.length]
  return (
    <div className="demobar">
      <a href="#demos" className="home">CloudRTech</a>
      <a href={'#' + at(-1).slug} className="step" aria-label={`Previous demo: ${at(-1).name}`}><ArrowLeft size={18} /></a>
      <select id="demo-switch" aria-label="Switch demo" value={demo.slug} onChange={(e) => (location.hash = e.target.value)}>
        {industries.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}
      </select>
      <a href={'#' + at(1).slug} className="step" aria-label={`Next demo: ${at(1).name}`}><ArrowRight size={18} /></a>
      <a href="#contact" className="want" onClick={() => { try { sessionStorage.setItem('want', demo.name) } catch { /* optional */ } }}>
        Get this website
      </a>
    </div>
  )
}
