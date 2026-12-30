import { useEffect, useState } from 'react'
import { ShoppingBag, X, Heart } from 'lucide-react'
import './store.css'
import { StoreArt, Garment } from '../art1.jsx'
import { Form, Faq, Foot, Pick, PERSON, inr, go } from '../../lib.jsx'

const S = ['S', 'M', 'L', 'XL'], O = ['One size']
const goods = [
  { id: 1, n: 'Block-print kurta', cat: 'Women', p: 1890, k: 'kurta', c: '#0fae7a', d: '#fff200', bg: '#c9f2e2', s: S },
  { id: 2, n: 'Heavy cotton tee', cat: 'Men', p: 799, k: 'tee', c: '#111', d: '#ff8fc4', bg: '#ffd9ea', s: S },
  { id: 3, n: 'Dot day dress', cat: 'Women', p: 2290, k: 'dress', c: '#fff', d: '#e3150f', bg: '#ffb3a8', s: S },
  { id: 4, n: 'Canvas jacket', cat: 'Men', p: 3490, k: 'jacket', c: '#3a49e8', d: '#111', bg: '#cfd4ff', s: S },
  { id: 5, n: 'Straight jeans', cat: 'Women', p: 2150, k: 'jeans', c: '#2a4f8f', d: '#f0c66a', bg: '#d6e6ff', s: ['28', '30', '32', '34'] },
  { id: 6, n: 'Market tote', cat: 'Accessories', p: 990, k: 'bag', c: '#e3150f', d: '#111', bg: '#fff200', s: O },
  { id: 7, n: 'Court shoes', cat: 'Accessories', p: 2790, k: 'shoe', c: '#fff', d: '#3a49e8', bg: '#ff8fc4', s: ['6', '7', '8', '9', '10'] },
  { id: 8, n: 'Six-panel cap', cat: 'Accessories', p: 650, k: 'cap', c: '#ff7a1a', d: '#111', bg: '#ffe0c2', s: O },
  { id: 9, n: 'Linen short kurta', cat: 'Men', p: 1690, k: 'kurta', c: '#f6efe0', d: '#c98a33', bg: '#e6cfa6', s: S },
  { id: 10, n: 'Stripe-pocket tee', cat: 'Women', p: 850, k: 'tee', c: '#ff4fa0', d: '#fff', bg: '#fff', s: S },
  { id: 11, n: 'Black straight jeans', cat: 'Men', p: 2250, k: 'jeans', c: '#222', d: '#fff200', bg: '#c9f2e2', s: ['30', '32', '34', '36'] },
  { id: 12, n: 'Rain jacket', cat: 'Women', p: 3290, k: 'jacket', c: '#fff200', d: '#111', bg: '#cfd4ff', s: S },
]

export default function Ecommerce() {
  const [cat, setCat] = useState('All')
  const [sort, setSort] = useState('Featured')
  const [size, setSize] = useState({})
  const [cart, setCart] = useState([{ id: 4, s: 'M', q: 1 }])
  const [open, setOpen] = useState(false)
  const [like, setLike] = useState([])
  const [code, setCode] = useState('')
  const [pay, setPay] = useState(false)

  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', esc)
    return () => removeEventListener('keydown', esc)
  }, [])

  const list = goods.filter((g) => cat === 'All' || (cat === 'Saved' ? like.includes(g.id) : g.cat === cat))
  if (sort === 'Price: low to high') list.sort((a, b) => a.p - b.p)
  if (sort === 'Price: high to low') list.sort((a, b) => b.p - a.p)
  const lines = cart.map((l) => ({ ...l, g: goods.find((g) => g.id === l.id) }))
  const count = lines.reduce((s, l) => s + l.q, 0), sub = lines.reduce((s, l) => s + l.q * l.g.p, 0)
  const off = code.trim().toUpperCase() === 'DEMO10' ? sub * 0.1 : 0
  const ship = !sub || sub - off >= 1500 ? 0 : 80
  const total = sub - off + ship
  const add = (g) => {
    const s = size[g.id] || g.s[0]
    setCart((c) => (c.some((l) => l.id === g.id && l.s === s) ? c.map((l) => (l.id === g.id && l.s === s ? { ...l, q: l.q + 1 } : l)) : [...c, { id: g.id, s, q: 1 }]))
    setPay(false); setOpen(true)
  }
  const close = () => { setOpen(false); setPay(false) }
  const qty = (l, n) => setCart((c) => c.map((x) => (x.id === l.id && x.s === l.s ? { ...x, q: x.q + n } : x)).filter((x) => x.q > 0))

  return (
    <div className="site store">
      <header className="bar">
        <button className="brand" onClick={() => window.scrollTo(0, 0)}>Thread Theory</button>
        <nav aria-label="Demo website"><button onClick={() => go('shop')}>Shop</button><button onClick={() => go('about')}>About</button><button onClick={() => go('faq')}>Help</button></nav>
        <button className="bagbtn" onClick={() => setOpen(true)} aria-label={`Open cart, ${count} items`}><ShoppingBag /> {count}</button>
      </header>
      <div className="top"><StoreArt /><h1>New colours are in</h1><button className="btn" onClick={() => go('shop')}>Shop the rail</button></div>

      <section className="shop" id="shop">
        <div className="tools">
          <Pick label="Category" options={['All', 'Women', 'Men', 'Accessories', ['Saved', `Saved (${like.length})`]]} value={cat} onChange={setCat} />
          <select id="sort" className="ctl" aria-label="Sort products" value={sort} onChange={(e) => setSort(e.target.value)}>{['Featured', 'Price: low to high', 'Price: high to low'].map((x) => <option key={x}>{x}</option>)}</select>
        </div>
        {!list.length && <p className="nil">Tap the heart on a product to save it here.</p>}
        <ul>
          {list.map((g) => (
            <li key={g.id}>
              <div className="ph" style={{ background: g.bg }}><Garment kind={g.k} c={g.c} d={g.d} />
                <button className="like" aria-pressed={like.includes(g.id)} aria-label={`Save ${g.n}`} onClick={() => setLike(like.includes(g.id) ? like.filter((x) => x !== g.id) : [...like, g.id])}><Heart fill={like.includes(g.id) ? '#111' : 'none'} /></button></div>
              <h2>{g.n}</h2><b>{inr(g.p)}</b>
              <div className="buy">
                <select id={'size-' + g.id} aria-label={`Size of ${g.n}`} value={size[g.id] || g.s[0]} onChange={(e) => setSize({ ...size, [g.id]: e.target.value })}>{g.s.map((s) => <option key={s}>{s}</option>)}</select>
                <button className="btn" onClick={() => add(g)}>Add to cart</button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec about" id="about"><h2>Small batches, cut and sewn in one workshop</h2><p>We make each style once, in 200 pieces, and move on. Fabric offcuts become the totes. If a seam opens in the first year, send it back and we mend it free.</p></section>
      <section className="sec" id="faq"><h2>Help</h2><Faq items={[['How long is delivery?', 'Three to five days in most cities. Free above ₹1,500.'], ['Can I return an order?', 'Within 14 days, unworn. We collect it from your door.'], ['How do I choose a size?', 'Between two sizes, take the larger. Every product is measured flat, in inches.']]} /></section>
      <Foot name="Thread Theory" lines={['Unit 9, Mill Compound', '022 555 0135', 'help@threadtheory.example']} />

      {open && (
        <div className="shade" onClick={(e) => e.target === e.currentTarget && close()}>
          <aside role="dialog" aria-modal="true" aria-label="Cart">
            <header><h2>{pay ? 'Checkout' : 'Your cart'}</h2><button autoFocus onClick={close} aria-label="Close cart"><X /></button></header>
            {!pay && lines.map((l) => (
              <div className="line" key={l.id + l.s}><div className="ph" style={{ background: l.g.bg }}><Garment kind={l.g.k} c={l.g.c} d={l.g.d} /></div>
                <div><b>{l.g.n}</b><p>{l.s}, {inr(l.g.p)}</p><p className="q"><button onClick={() => qty(l, -1)} aria-label={`One less ${l.g.n}`}>−</button>{l.q}<button onClick={() => qty(l, 1)} aria-label={`One more ${l.g.n}`}>+</button></p></div></div>
            ))}
            {!count && !pay && <p>Your cart is empty. Close this and pick something bright.</p>}
            {!!count && !pay && <div className="field"><label htmlFor="coupon">Coupon (try DEMO10)</label><input id="coupon" value={code} onChange={(e) => setCode(e.target.value)} /></div>}
            {!!count && <dl><div><dt>Items</dt><dd>{inr(sub)}</dd></div>{off > 0 && <div><dt>DEMO10</dt><dd>−{inr(off)}</dd></div>}<div><dt>Delivery</dt><dd>{ship ? inr(ship) : 'Free'}</dd></div><div className="sum"><dt>Total</dt><dd>{inr(total)}</dd></div></dl>}
            {!!count && !pay && <button className="btn" onClick={() => setPay(true)}>Go to checkout</button>}
            {pay && <Form
              site="Thread Theory" type="Store order" onSent={() => setCart([])} button={`Place demo order, ${inr(total)}`}
              extra={{ Items: lines.map((l) => `${l.g.n} (${l.s}) × ${l.q}`).join(', '), Total: inr(total) }}
              fields={[...PERSON, { n: 'addr', l: 'Delivery address', t: 'textarea' }, { n: 'pay', l: 'Pay by', t: 'select', o: ['Cash on delivery', 'UPI (demo)', 'Card (demo)'], wide: true }]}
              done={(v) => <h3>Order placed, {v.name}. No money was taken.</h3>}
            />}
          </aside>
        </div>
      )}
    </div>
  )
}
