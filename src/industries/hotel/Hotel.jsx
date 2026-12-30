import { useState } from 'react'
import './hotel.css'
import { HotelArt } from '../art1.jsx'
import { Nav, Form, Faq, Foot, PERSON, inr, day, niceDate, go } from '../../lib.jsx'

const rooms = [
  { id: 'garden', name: 'Garden room', rate: 6800, sleeps: 2, size: '32 sq m', bed: 'King bed', view: 'Courtyard', left: 4, tone: ['#5b7d4f', '#f2d9b8'] },
  { id: 'sea', name: 'Sea balcony room', rate: 9400, sleeps: 3, size: '41 sq m', bed: 'King bed and day bed', view: 'Sea', left: 2, tone: ['#d9607a', '#ffd2a8'] },
  { id: 'family', name: 'Family suite', rate: 14200, sleeps: 5, size: '68 sq m', bed: 'King bed and two singles', view: 'Pool', left: 3, tone: ['#3f7f94', '#d3eef0'] },
  { id: 'villa', name: 'Lagoon villa', rate: 23500, sleeps: 4, size: '110 sq m', bed: 'Two king beds', view: 'Private pool', left: 1, tone: ['#4b1c52', '#f4a58c'] },
]
const around = [
  ['Seawater pool', 'Open 6 am to 9 pm, with a shallow end for children.'],
  ['Copper Lamp restaurant', 'Coastal food for breakfast, lunch and dinner. Tables on the sand after sunset.'],
  ['Spa', 'Six treatment rooms. Massages from 45 minutes.'],
  ['Boat trips', 'Backwater mornings and dolphin watching, November to April.'],
  ['Weddings and events', 'A lawn for 300 guests and a hall for 120.'],
  ['Airport car', 'A 50-minute drive, booked with your room.'],
]

const RoomPic = ({ tone: [a, b] }) => (
  <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="400" height="260" fill={b} /><rect x="230" y="24" width="140" height="130" fill={a} /><circle cx="318" cy="98" r="24" fill="#fff0cf" /><path d="M230 120h140v34H230z" fill="#0003" /><path d="M222 16h22v150h-22zM356 16h22v150h-22z" fill="#fff" />
    <path d="M0 200h400v60H0z" fill="#2b123033" /><rect x="24" y="92" width="180" height="70" rx="12" fill="#2b1230" /><rect x="20" y="146" width="196" height="70" fill="#fff" /><path d="M20 176h196v40H20z" fill={a} /><rect x="36" y="126" width="72" height="34" rx="10" fill="#fff" /><rect x="118" y="126" width="72" height="34" rx="10" fill="#f3e6dd" />
    <path d="M286 190h70v10h-70zM294 200v34M348 200v34" fill="#2b1230" stroke="#2b1230" strokeWidth="5" /><path d="M308 190q-6-30 12-40 18 10 12 40z" fill="#5b7d4f" />
  </svg>
)

export default function Hotel() {
  const [inn, setIn] = useState(day(7))
  const [out, setOut] = useState(day(9))
  const [guests, setGuests] = useState(2)
  const [pick, setPick] = useState('sea')
  const nights = Math.max(1, Math.round((new Date(out + 'T12:00') - new Date(inn + 'T12:00')) / 864e5) || 1)
  const room = rooms.find((r) => r.id === pick)
  const base = room.rate * nights, tax = base * 0.18
  const changeIn = (v) => {
    if (!v) return
    setIn(v)
    if (v >= out) { const d = new Date(v + 'T12:00'); d.setDate(d.getDate() + 1); setOut([d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-')) }
  }
  const changeGuests = (g) => { setGuests(g); if (room.sleeps < g) setPick(rooms.find((r) => r.sleeps >= g).id) }

  return (
    <div className="site hotel">
      <div className="top">
        <div className="pic"><HotelArt /></div>
        <Nav brand="Nila Bay" links={[['rooms', 'Rooms'], ['resort', 'The resort'], ['about', 'About'], ['faq', 'Questions']]} cta={['book', 'Book a stay']} />
        <h1>Evenings by the sea at Nila Bay</h1>
        <form className="dates" onSubmit={(e) => { e.preventDefault(); go('rooms') }}>
          <label>Arrive<input id="hotel-in" type="date" min={day()} value={inn} onChange={(e) => changeIn(e.target.value)} /></label>
          <label>Leave<input id="hotel-out" type="date" min={inn} value={out} onChange={(e) => e.target.value > inn && setOut(e.target.value)} /></label>
          <label>Guests<select id="hotel-guests" value={guests} onChange={(e) => changeGuests(+e.target.value)}>{[1, 2, 3, 4, 5].map((g) => <option key={g}>{g}</option>)}</select></label>
          <button className="btn">See rooms</button>
        </form>
      </div>

      <section className="sec" id="rooms">
        <h2>Rooms for {guests} {guests > 1 ? 'guests' : 'guest'}, {nights} {nights > 1 ? 'nights' : 'night'}</h2>
        <p>{niceDate(inn)} to {niceDate(out)}. Prices are per night, before 18% GST.</p>
        <div className="rooms">
          {rooms.map((r) => {
            const small = r.sleeps < guests
            return (
              <article key={r.id} className={small ? 'small' : ''}>
                <RoomPic tone={r.tone} />
                <div>
                  <h3>{r.name}</h3>
                  <p>{r.bed}. {r.view} view. {r.size}. Sleeps {r.sleeps}.</p>
                  <p className="rate"><b>{inr(r.rate)}</b> {small ? `Too small for ${guests} guests` : `${r.left} left`}</p>
                  <button className="btn" disabled={small} aria-pressed={pick === r.id} onClick={() => { setPick(r.id); go('book') }}>{pick === r.id && !small ? 'Selected' : 'Choose room'}</button>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <section className="sec book" id="book">
        <div className="bill">
          <h2>Your stay</h2>
          <dl>
            <div><dt>{room.name}</dt><dd>{inr(room.rate)} × {nights}</dd></div>
            <div><dt>{niceDate(inn)} to {niceDate(out)}</dt><dd>{inr(base)}</dd></div>
            <div><dt>GST 18%</dt><dd>{inr(tax)}</dd></div>
            <div className="sum"><dt>Total</dt><dd>{inr(base + tax)}</dd></div>
          </dl>
          <p>Breakfast is included. Free cancellation until 48 hours before arrival.</p>
        </div>
        <Form
          site="Nila Bay Resort" type="Room booking" button="Request this booking"
          extra={{ Room: room.name, Arrive: inn, Leave: out, Guests: guests, Total: inr(base + tax) }}
          fields={[...PERSON, { n: 'email', l: 'Email', t: 'email', wide: true }, { n: 'note', l: 'Anything we should know', t: 'textarea', opt: true }]}
          done={(v) => <h3>{v.name}, your {room.name.toLowerCase()} request is in.</h3>}
        />
      </section>

      <section className="sec resort" id="resort">
        <h2>Around the resort</h2>
        <dl>{around.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
      </section>

      <section className="sec two" id="about">
        <div><h2>About Nila Bay</h2><p>Forty-two rooms on a quiet curve of beach, between a fishing village and a coconut grove. Most of our staff grew up within ten kilometres and will tell you where to eat outside the resort too.</p></div>
        <div id="faq"><Faq items={[['When can we check in?', 'From 2 pm. Check-out is by 11 am. We store bags on both days.'], ['Do children stay free?', 'Children under 6 stay free in your bed. An extra bed costs ₹1,500 a night.'], ['Are pets allowed?', 'Yes, in garden rooms, for ₹1,000 a stay.'], ['How do we pay?', 'By card, UPI or bank transfer once we confirm the room.']]} /></div>
      </section>
      <Foot name="Nila Bay Resort" lines={['Beach Road, Nila Bay', '044 555 0142', 'stay@nilabay.example']} />
    </div>
  )
}
