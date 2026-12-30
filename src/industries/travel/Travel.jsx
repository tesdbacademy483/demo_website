import { useState } from 'react'
import './travel.css'
import { TravelArt } from '../art2.jsx'
import { Nav, Form, Faq, Foot, Pick, PERSON, inr, go } from '../../lib.jsx'

const trips = [
  { n: 'Backwater houseboats', at: 'Kerala', days: 4, p: 18500, mood: 'Slow', when: 'Winter', c: ['#0f8a8c', '#ffb45e', '#d6f4ea'], pic: 'boat', plan: ['Arrive in Kochi, walk the old spice market', 'Board the houseboat, lunch on deck, sleep on the water', 'Village cycling and a toddy-shop lunch', 'Sunrise canoe, then the drive back'] },
  { n: 'Ladakh high passes', at: 'Ladakh', days: 7, p: 42000, mood: 'Adventure', when: 'Summer', c: ['#7a4a86', '#8fc9f0', '#f3e2c4'], pic: 'peak', plan: ['Fly to Leh and rest', 'Monasteries near Leh, easy walks', 'Khardung La to Nubra Valley', 'Sand dunes and hot springs', 'Shyok road to Pangong Lake', 'Lake morning, back to Leh', 'Fly home'] },
  { n: 'Desert camp and forts', at: 'Rajasthan', days: 5, p: 26500, mood: 'Family', when: 'Winter', c: ['#d9762a', '#ffd98a', '#8a3a1c'], pic: 'fort', plan: ['Jodhpur, blue lanes and the fort', 'Drive to Jaisalmer', 'Golden Fort, havelis, puppet show', 'Camel ride and a night in the dunes', 'Sunrise tea and flight home'] },
  { n: 'Monsoon waterfalls', at: 'Coorg', days: 3, p: 13500, mood: 'Slow', when: 'Monsoon', c: ['#1f7a4a', '#a9cdbb', '#eaf7f0'], pic: 'fall', plan: ['Reach the estate, coffee tasting', 'Abbey Falls and a long walk in raincoats', 'Elephant camp, then home'] },
  { n: 'Reef and lagoon', at: 'Andaman', days: 6, p: 38900, mood: 'Adventure', when: 'Winter', c: ['#1277b5', '#ffe39a', '#bff0ea'], pic: 'sea', plan: ['Fly to Port Blair, light and sound show', 'Ferry to Havelock', 'First dive or glass-bottom boat', 'Radhanagar beach', 'Neil Island by ferry', 'Fly home'] },
  { n: 'Toy train hills', at: 'Darjeeling', days: 5, p: 24800, mood: 'Family', when: 'Summer', c: ['#3a7d6b', '#ffc9b0', '#fff'], pic: 'peak', plan: ['Drive up from Bagdogra', 'Sunrise over Kanchenjunga, tea garden', 'Toy train to Ghum', 'Zoo and mountaineering museum', 'Drive down and fly home'] },
]
const Card = ({ t: { c: [a, b, d], pic } }) => (
  <svg viewBox="0 0 300 380" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="300" height="380" fill={b} /><circle cx="216" cy="92" r="40" fill={d} />
    {{ boat: <><path d="M0 220q80-40 150-14t150-16v190H0z" fill="#12726f" /><rect y="244" width="300" height="136" fill={a} /><path d="M60 270h190q-14 36-44 36H92q-26 0-32-36z" fill="#4a1d10" /><path d="M84 270q0-58 66-58t70 58z" fill="#e8c07a" /></>, peak: <><path d="M-20 300 100 110l70 100 46-60 104 150v80H-20z" fill={a} /><path d="M100 110l-44 70 28-8 20 22 20-24 24 8z" fill="#fff" /><path d="M0 320q90-50 160-20t140-10v90H0z" fill="#0003" /></>, fort: <><path d="M40 270V170h30v-24h26v24h50v-40h34v40h50v-24h26v24h20v100z" fill={d} /><path d="M80 270v-40a14 14 0 0 1 28 0v40zM176 270v-40a14 14 0 0 1 28 0v40z" fill="#4a1d10" /><path d="M0 280q90-50 170-10t130-20v130H0z" fill={a} /><path d="M0 330q120-50 300 0v50H0z" fill="#b85c1c" /></>, fall: <><path d="M0 130q60-50 116-20v270H0zM300 110q-60-30-116 10v260h116z" fill={a} /><path d="M112 116h76l12 220H98z" fill="#fff" /><path d="M130 116v210M156 116v220M176 120v200" stroke="#a9d8e0" strokeWidth="5" /><path d="M0 330q150-30 300 0v50H0z" fill="#125234" /></>, sea: <><rect y="190" width="300" height="190" fill={a} /><path d="M0 330q120-60 300-20v70H0z" fill="#ffe9b8" /><path d="M0 306q120-60 300-20v24Q120 270 0 330z" fill={d} /><path d="M60 226h70l-10 18H72zM94 222v-54l34 50z" fill="#fff" /></> }[pic]}
  </svg>
)

export default function Travel() {
  const [when, setWhen] = useState('Any season')
  const [mood, setMood] = useState('Any pace')
  const [trip, setTrip] = useState(trips[0])
  const [ad, setAd] = useState(2)
  const [kid, setKid] = useState(1)
  const [stay, setStay] = useState('Comfort')
  const list = trips.filter((t) => (when === 'Any season' || t.when === when) && (mood === 'Any pace' || t.mood === mood))
  const each = trip.p * { Simple: 0.85, Comfort: 1, Luxury: 1.6 }[stay]
  const total = each * ad + each * 0.6 * kid
  return (
    <div className="site trail">
      <div className="top"><TravelArt /><Nav brand="Monsoon Trails" links={[['trips', 'Trips'], ['plan', 'Day plan'], ['about', 'About'], ['faq', 'Questions']]} cta={['plan', 'Price a trip']} /><h1>Go when the season is right</h1></div>

      <section className="sec" id="trips">
        <h2>Six trips we run ourselves</h2>
        <div className="flt"><Pick label="Season" options={['Any season', 'Winter', 'Summer', 'Monsoon']} value={when} onChange={setWhen} /><Pick label="Pace" options={['Any pace', 'Slow', 'Family', 'Adventure']} value={mood} onChange={setMood} /></div>
        {!list.length && <p>No trip fits both choices. Try another season or pace.</p>}
        <ul className="cards">{list.map((t) => <li key={t.n}><button aria-pressed={trip === t} onClick={() => { setTrip(t); go('plan') }}><Card t={t} /><span className="tx"><b>{t.n}</b><span>{t.at}, {t.days} days, best in {t.when.toLowerCase()}</span><span>{inr(t.p)} a person</span></span></button></li>)}</ul>
      </section>

      <section className="sec plan" id="plan">
        <div><h2>{trip.n}</h2><p>{trip.at}, {trip.days} days. Hotels, breakfast, transport and a local guide are included. Flights are extra.</p>
          <ol>{trip.plan.map((d, i) => <li key={d}><b>Day {i + 1}</b>{d}</li>)}</ol></div>
        <div className="price">
          <h3>Price for your group</h3>
          {[['Adults', ad, setAd, 1], ['Children under 12', kid, setKid, 0]].map(([l, v, s, min]) => <div className="cnt" key={l}><span>{l}</span><button onClick={() => s(Math.max(min, v - 1))} aria-label={`Fewer ${l.toLowerCase()}`}>−</button><b>{v}</b><button onClick={() => s(Math.min(12, v + 1))} aria-label={`More ${l.toLowerCase()}`}>+</button></div>)}
          <Pick label="Hotels" options={['Simple', 'Comfort', 'Luxury']} value={stay} onChange={setStay} />
          <p className="tot" aria-live="polite"><b>{inr(total)}</b> for {ad + kid} {ad + kid === 1 ? 'person' : 'people'}, before 5% GST</p>
          <Form site="Monsoon Trails" type="Trip request" button="Request this trip" extra={{ Trip: trip.n, Group: `${ad} adults, ${kid} children`, Hotels: stay, Price: inr(total) }} fields={[...PERSON, { n: 'date', l: 'Start date', t: 'date', wide: true }]} done={(v) => <h3>Start packing, {v.name}!</h3>} />
        </div>
      </section>

      <section className="sec sun" id="about"><h2>Small groups, local guides</h2><p>Groups stay under fourteen people. Our guides live where they guide, so plans change when a road floods or a festival starts next door, and the trip is better for it.</p></section>
      <section className="sec" id="faq"><h2>Questions</h2><Faq items={[['What if I have to cancel?', 'Full refund up to 30 days before. Half after that, until 10 days before.'], ['Can you book flights?', 'Yes, at the airline’s price with no fee added.'], ['Is Ladakh safe for older parents?', 'Many go without trouble, but the altitude is serious. Ask your doctor, and plan two rest days in Leh.']]} /></section>
      <Foot name="Monsoon Trails" lines={['6 Lighthouse Lane', '0484 555 0166', 'go@monsoontrails.example']} />
    </div>
  )
}
