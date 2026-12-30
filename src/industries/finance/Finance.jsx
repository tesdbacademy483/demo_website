import { useState } from 'react'
import './finance.css'
import { Nav, Form, Faq, Foot, Pick, Range, PERSON, inr, lakh, emi, go } from '../../lib.jsx'

const grow = (m, r, y) => { const i = r / 1200, n = y * 12; return i ? m * (((1 + i) ** n - 1) / i) * (1 + i) : m * n }

/* Savings by year: what you put in, and growth on top */
function Bars({ m, r, y }) {
  const max = grow(m, r, y), step = y > 15 ? 5 : y > 8 ? 2 : 1
  return (
    <div className="bars" role="img" aria-label={`Savings grow to ${lakh(max)} in ${y} years`}>
      {Array.from({ length: y }, (_, i) => {
        const yr = i + 1, v = grow(m, r, yr), put = m * 12 * yr
        return <div key={yr} title={`Year ${yr}: ${lakh(v)}`}><i style={{ height: ((v - put) / max) * 100 + '%' }} /><b style={{ height: (put / max) * 100 + '%' }} /><span>{yr % step === 0 || yr === y && y % step > step / 2 ? yr : ''}</span></div>
      })}
    </div>
  )
}

export default function Finance() {
  const [m, setM] = useState(10000)
  const [r, setR] = useState(10)
  const [y, setY] = useState(15)
  const [amt, setAmt] = useState(20)
  const [topic, setTopic] = useState('Personal planning')
  const v = grow(m, r, y), put = m * 12 * y
  const loans = [['Home loan', 8.6, 20], ['Business loan', 13.5, 5], ['Loan against property', 10.2, 12]]
  return (
    <div className="site fin">
      <Nav brand="Anchor Ledger" links={[['services', 'Services'], ['loans', 'Loans'], ['about', 'About'], ['faq', 'Questions']]} cta={['meet', 'Book a consultation']} />
      <div className="top sec">
        <div className="calc">
          <h1>{inr(m)} a month could become {lakh(v)}</h1>
          <Range id="fm" label="You save each month" out={inr(m)} min={1000} max={100000} step={1000} value={m} onChange={setM} />
          <Range id="fr" label="If it grows each year by" out={r + '%'} min={4} max={14} step={0.5} value={r} onChange={setR} />
          <Range id="fy" label="For" out={`${y} years`} min={3} max={30} value={y} onChange={setY} />
          <button className="btn" onClick={() => go('meet')}>Talk this through</button>
        </div>
        <div><Bars m={m} r={r} y={y} /><p className="key"><span><i className="k1" />You put in {lakh(put)}</span><span><i className="k2" />Growth {lakh(v - put)}</span></p><p className="note">Years from today. This is arithmetic, not a promise: real returns go up and down, and you can lose money.</p></div>
      </div>

      <section className="sec white" id="services">
        <h2>Services</h2>
        <dl className="svc">{[['Personal planning', 'A written plan for school fees, a home and retirement, reviewed every year.', 'Fixed fee from ₹12,000'], ['Tax and filing', 'Income tax and GST returns, notices and registrations.', 'From ₹2,500 a return'], ['Company accounts', 'Monthly books, payroll and reports your bank will accept.', 'From ₹9,000 a month'], ['Business consulting', 'Pricing, cash flow and preparing for a loan or an investor.', 'Quoted per project'], ['HR consultancy', 'Hiring, contracts, policies and compliance for teams up to 200.', 'From ₹15,000 a month'], ['Audit support', 'Papers in order before the auditor arrives.', 'Quoted per project']].map(([t, d, p]) => <div key={t}><dt>{t}</dt><dd>{d}</dd><dd><b>{p}</b></dd><dd><button onClick={() => { setTopic(t); go('meet') }}>Ask about this</button></dd></div>)}</dl>
      </section>

      <section className="sec" id="loans">
        <h2>Compare loan payments</h2>
        <Range id="famt" label="Loan amount" out={lakh(amt * 1e5)} min={5} max={100} step={5} value={amt} onChange={setAmt} />
        <div className="scroll"><table><thead><tr><th>Loan</th><th>Rate, length</th><th>A month</th><th>Total interest</th></tr></thead><tbody>{loans.map(([n, rt, yr]) => { const e = emi(amt * 1e5, rt, yr); return <tr key={n}><th scope="row">{n}</th><td>{rt}%, {yr} yr</td><td>{inr(e)}</td><td>{lakh(e * yr * 12 - amt * 1e5)}</td></tr> })}</tbody></table></div>
        <p className="note">Sample rates for this demo.</p>
      </section>

      <section className="sec blue" id="about"><h2>We charge you, so nobody else pays us</h2><p>We take no commission on any policy, fund or loan. You pay a fee you know in advance, and you keep every document we write.</p></section>

      <section className="sec white two" id="meet">
        <div><h2>Book a consultation</h2><p>Forty-five minutes, in the office or by video. The first one is free.</p><Pick label="Topic" options={['Personal planning', 'Tax and filing', 'Company accounts', 'Business consulting', 'HR consultancy', 'Audit support']} value={topic} onChange={setTopic} /></div>
        <Form site="Anchor Ledger" type="Consultation" button="Book consultation" extra={{ Topic: topic, Calculator: `${inr(m)} a month, ${y} years, ${r}%` }} fields={[...PERSON, { n: 'date', l: 'Date', t: 'date' }, { n: 'how', l: 'Meet', t: 'select', o: ['Video call', 'At the office', 'Phone call'] }]} done={(x) => <h3>{x.name}, your {topic.toLowerCase()} consultation is requested.</h3>} />
      </section>
      <section className="sec white" id="faq"><h2>Questions</h2><Faq items={[['Do you hold my money?', 'Never. Your investments stay in your own accounts, in your name.'], ['What should I bring?', 'Last year’s tax return, loan statements and a rough list of monthly spending.'], ['Do you work with small businesses?', 'Most of our clients have between 3 and 60 employees.']]} /></section>
      <Foot name="Anchor Ledger Advisors" lines={['Suite 7, Exchange Building', '022 555 0181', 'desk@anchorledger.example']} />
    </div>
  )
}
