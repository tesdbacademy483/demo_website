import { useState } from 'react'
import './restaurant.css'
import { FoodArt } from '../art2.jsx'
import { Nav, Form, Faq, Foot, Pick, PERSON, inr, go } from '../../lib.jsx'

const menu = {
  'To begin': [['Curry leaf potatoes', 'Crisp baby potatoes, lime', 220, 1], ['Pepper prawns', 'Black pepper, shallots', 420, 0, 1], ['Banana flower fritters', 'With coconut chutney', 240, 1]],
  'From the pot': [['Tamarind fish curry', 'Clay pot, gingelly oil', 460, 0, 1], ['Village chicken', 'Roasted coconut, star anise', 430, 0, 1], ['Drumstick sambar', 'Toor dal, small onions', 210, 1], ['Brinjal in tamarind', 'Peanut and sesame', 280, 1, 1]],
  'Rice and bread': [['Banana leaf meal', 'Rice, five sides, payasam', 360, 1], ['Seeraga samba biryani', 'Mutton, short-grain rice', 480, 0, 1], ['Malabar parotta', 'Two, flaky', 90, 1]],
  Sweet: [['Elaneer payasam', 'Tender coconut, served cold', 180, 1], ['Jaggery ice cream', 'With sesame brittle', 190, 1]],
  Drinks: [['Filter coffee', 'Tumbler and davara', 70, 1], ['Nannari sherbet', 'Lime, basil seeds', 110, 1]],
}
const all = Object.values(menu).flat()
const slots = ['12:30 pm', '1:15 pm', '2:00 pm', '7:00 pm', '7:45 pm', '8:30 pm', '9:15 pm']

export default function Restaurant() {
  const [diet, setDiet] = useState('all')
  const [cart, setCart] = useState({ 'Banana leaf meal': 2 })
  const [mode, setMode] = useState('table')
  const [ppl, setPpl] = useState(4)
  const [slot, setSlot] = useState('7:45 pm')
  const q = (n, d) => setCart((c) => { const x = { ...c, [n]: (c[n] || 0) + d }; if (x[n] < 1) delete x[n]; return x })
  const lines = Object.entries(cart).map(([n, k]) => [n, k, all.find((a) => a[0] === n)[2]])
  const sub = lines.reduce((s, [, k, p]) => s + k * p, 0), count = lines.reduce((s, [, k]) => s + k, 0)
  return (
    <div className="site food">
      <div className="top">
        <div className="pic"><FoodArt /></div>
        <Nav brand="Tamarind Table" links={[['menu', 'Menu'], ['story', 'Our kitchen'], ['faq', 'Good to know']]} cta={['book', 'Reserve']} />
      </div>
      <div className="title"><h1>Lunch on a banana leaf, dinner from the clay pot</h1><p>Open every day, noon to 3:30 pm and 7 pm to 11 pm.</p>
        <p className="go"><button className="btn" onClick={() => { setMode('table'); go('book') }}>Reserve a table</button><button className="btn alt" onClick={() => go('menu')}>Order takeaway</button></p></div>

      <section className="sec menu" id="menu">
        <h2>Menu</h2>
        <Pick label="Diet" options={[['all', 'Everything'], ['veg', 'Vegetarian'], ['mild', 'Not spicy']]} value={diet} onChange={setDiet} />
        <div className="cards">
          {Object.entries(menu).map(([sec, items]) => {
            const show = items.filter(([, , , veg, hot]) => (diet === 'veg' ? veg : diet === 'mild' ? !hot : true))
            return !!show.length && (
              <div key={sec}><h3>{sec}</h3>
                <ul>{show.map(([n, d, p, veg, hot]) => (
                  <li key={n}><i className={veg ? 'veg' : 'non'} role="img" aria-label={veg ? 'Vegetarian' : 'Non-vegetarian'} /><div><b>{n}</b><p>{d}{hot ? '. Spicy' : ''}</p></div><span>{inr(p)}</span>
                    {cart[n] ? <span className="qty"><button onClick={() => q(n, -1)} aria-label={`One less ${n}`}>−</button>{cart[n]}<button onClick={() => q(n, 1)} aria-label={`One more ${n}`}>+</button></span> : <button className="add" onClick={() => q(n, 1)} aria-label={`Add ${n}`}>Add</button>}</li>
                ))}</ul></div>
            )
          })}
        </div>
        {count > 0 && <button className="tray" onClick={() => { setMode('order'); go('book') }}>{count} in your order, {inr(sub)}. Review it</button>}
      </section>

      <section className="sec book" id="book">
        <Pick label="What would you like to do" options={[['table', 'Reserve a table'], ['order', `Takeaway order (${count})`]]} value={mode} onChange={setMode} />
        {mode === 'table' ? (
          <div className="cols" key="t">
            <div><h2>A table for {ppl}</h2>
              <h3>How many of you?</h3><Pick label="People" options={[1, 2, 3, 4, 5, 6, 8, 10]} value={ppl} onChange={setPpl} />
              <h3>What time?</h3><Pick label="Time" options={slots} value={slot} onChange={setSlot} />
              <svg viewBox="0 0 300 170" className="tbl" aria-hidden="true"><rect x="60" y="50" width="180" height="70" rx="8" fill="#e88a1a" /><rect x="60" y="50" width="180" height="12" rx="6" fill="#ffd98a" />{Array.from({ length: ppl }, (_, i) => { const top = i % 2 === 0, k = Math.floor(i / 2), n = Math.ceil((ppl + (top ? 0 : -1)) / 2); return <g key={i}><circle cx={60 + (180 / (n + 1)) * (k + 1)} cy={top ? 26 : 146} r="13" fill="#ffd98a" /><ellipse cx={60 + (180 / (n + 1)) * (k + 1)} cy={top ? 68 : 104} rx="12" ry="7" fill="#3f8f3a" /></g> })}</svg></div>
            <Form site="Tamarind Table" type="Table reservation" button={`Reserve for ${ppl} at ${slot}`} extra={{ People: ppl, Time: slot }} fields={[...PERSON, { n: 'date', l: 'Date', t: 'date', wide: true }, { n: 'note', l: 'Birthday, allergy or high chair', t: 'textarea', opt: true }]} done={(v) => <h3>See you at {slot}, {v.name}.</h3>} />
          </div>
        ) : (
          <div className="cols" key="o">
            <div><h2>Your order</h2>
              {lines.length ? <dl>{lines.map(([n, k, p]) => <div key={n}><dt>{k} × {n}</dt><dd>{inr(k * p)}</dd></div>)}<div><dt>GST 5%</dt><dd>{inr(sub * 0.05)}</dd></div><div className="sum"><dt>Total</dt><dd>{inr(sub * 1.05)}</dd></div></dl> : <p>Nothing yet. Add dishes from the menu.</p>}</div>
            <Form site="Tamarind Table" type="Takeaway order" button="Place takeaway order" onSent={() => setCart({})} extra={{ Items: lines.map(([n, k]) => `${k} × ${n}`).join(', ') || 'None', Total: inr(sub * 1.05) }} fields={[...PERSON, { n: 'at', l: 'Pick up', t: 'select', o: ['In 30 minutes', 'In 45 minutes', 'In 1 hour'], wide: true }]} done={(v) => <h3>Cooking now, {v.name}.</h3>} />
          </div>
        )}
      </section>

      <section className="sec story" id="story"><h2>Our kitchen</h2><div className="cols"><p>We soak, grind and roast every spice paste in the morning. The fish curry rests overnight in its pot, because tamarind tastes better the next day.</p><p>Vegetables come from three farms within 60 km. When something is finished for the day, we take it off the menu and cook something else.</p></div></section>
      <section className="sec" id="faq"><h2>Good to know</h2><Faq items={[['Is there parking?', 'Twenty cars behind the restaurant, with an attendant after 7 pm.'], ['Do you host parties?', 'The upstairs hall seats 80. Write to us with a date and we send a menu and price.'], ['Is vegetarian food cooked separately?', 'Yes, on its own stove with its own vessels.']]} /></section>
      <Foot name="Tamarind Table" lines={['27 Canal Street', '044 555 0171', 'table@tamarind.example']} />
    </div>
  )
}
