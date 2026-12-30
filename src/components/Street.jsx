import { useRef } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { industries } from '../data/industries.js'

/* Rows of windows */
const W = ({ x, y, c, r = 1, w = 18, h = 22, gx = 10, gy = 14, f = '#ffe9a8' }) =>
  Array.from({ length: c * r }, (_, i) => (
    <rect key={i} x={x + (i % c) * (w + gx)} y={y + Math.floor(i / c) * (h + gy)} width={w} height={h} fill={f} />
  ))
const Sign = ({ x = 100, y, t, f = '#fff', s = 17, font }) => (
  <text x={x} y={y} textAnchor="middle" fill={f} fontSize={s} fontWeight="700" style={{ fontFamily: `${font}, sans-serif` }}>{t}</text>
)
const Tree = ({ x, s = 1, f = '#1f9d63' }) => (
  <g transform={`translate(${x} 280) scale(${s})`}>
    <rect x="-3" y="-34" width="6" height="34" fill="#6b3f22" />
    <circle cy="-50" r="24" fill={f} /><path d="M0-74a24 24 0 0 1 0 48z" fill="#0004" />
  </g>
)

/* Fifteen buildings, 200 wide, standing on y=280 */
const B = {
  hotel: (f) => <>
    <rect x="22" y="50" width="156" height="230" fill="#7b2d5b" /><rect x="138" y="50" width="40" height="230" fill="#5f1f46" />
    <W x={36} y={88} c={4} r={4} w={24} h={24} gx={11} /><rect x="14" y="40" width="172" height="12" fill="#e9b87b" />
    <rect x="50" y="8" width="100" height="32" fill="#2b1230" /><Sign y={30} t="HOTEL" f="#ffcf9e" font={f} s={21} />
    <path d="M60 246h80l12 14H48z" fill="#e9b87b" /><rect x="78" y="260" width="44" height="20" fill="#2b1230" /></>,
  school: (f) => <>
    <rect x="10" y="150" width="180" height="130" fill="#ff7d45" /><path d="M56 150 100 98l44 52z" fill="#1c2f6b" />
    <rect x="62" y="150" width="76" height="130" fill="#ffc928" /><circle cx="100" cy="134" r="11" fill="#fff" /><path d="M100 127v7h6" stroke="#1c2f6b" strokeWidth="2" fill="none" />
    <path d="M100 98V56" stroke="#1c2f6b" strokeWidth="3" /><path d="M100 56h30l-8 9 8 9h-30z" fill="#fff" />
    <Sign y={176} t="SCHOOL" f="#1c2f6b" font={f} s={18} /><W x={20} y={176} c={1} r={2} w={30} h={28} /><W x={150} y={176} c={1} r={2} w={30} h={28} />
    <path d="M82 280v-52a18 18 0 0 1 36 0v52z" fill="#1c2f6b" /></>,
  college: (f) => <>
    <rect x="8" y="130" width="184" height="150" fill="#a5293c" /><rect x="8" y="122" width="184" height="10" fill="#f6e7d8" />
    <path d="M30 122 100 72l70 50z" fill="#f6e7d8" /><path d="M58 114l42-30 42 30z" fill="#7a1626" /><path d="M84 72a16 16 0 0 1 32 0z" fill="#e0b45a" /><path d="M100 56V40" stroke="#e0b45a" strokeWidth="4" />
    <rect x="28" y="132" width="144" height="24" fill="#7a1626" /><Sign y={150} t="COLLEGE" font={f} s={16} />
    {[34, 64, 94, 124, 154].map((x) => <rect key={x} x={x} y="156" width="12" height="112" fill="#f6e7d8" />)}<rect x="24" y="268" width="152" height="12" fill="#f6e7d8" /></>,
  industrial: (f) => <>
    <path d="M148 280V60h20l6 220z" fill="#d7261e" /><path d="M148 90h21v14h-21zM148 120h21v14h-21z" fill="#fff" />
    <path d="M6 280V150l44-30v30l44-30v30l44-30v160z" fill="#59626a" /><path d="M6 150l44-30v30zM50 150l44-30v30zM94 150l44-30v30z" fill="#aebac2" />
    <rect x="6" y="176" width="132" height="28" fill="#ffd23f" /><Sign x={72} y={197} t="FACTORY" f="#141414" font={f} s={22} />
    <W x={18} y={218} c={3} w={26} h={18} gx={14} f="#cfe4ee" /><rect x="94" y="244" width="38" height="36" fill="#2b3136" />
    <circle cx="166" cy="44" r="12" fill="#fff9" /><circle cx="180" cy="26" r="17" fill="#fff9" /></>,
  'it-company': (f) => <>
    <path d="M30 280V60l80-32v252z" fill="#3b2fd0" /><path d="M110 280V28l60 40v212z" fill="#1b1464" />
    {[80, 108, 136, 164, 192, 220].map((y) => <path key={y} d={`M40 ${y + 4}l62-12v14l-62 10zM118 ${y - 8}l44 13v12l-44-11z`} fill={y % 3 ? '#8fd8ff' : '#ff7ac6'} />)}
    <rect x="44" y="244" width="112" height="36" fill="#0e0a3d" /><Sign y={268} t="SOFTWARE" font={f} s={15} /></>,
  healthcare: (f) => <>
    <rect x="14" y="80" width="172" height="200" fill="#fff" /><rect x="14" y="80" width="172" height="44" fill="#0c8f86" />
    <Sign y={109} t="HOSPITAL" font={f} s={22} /><rect x="76" y="30" width="48" height="50" fill="#fff" /><path d="M94 38h12v12h12v12h-12v12H94V62H82V50h12z" fill="#0c8f86" />
    <W x={28} y={140} c={5} r={3} w={20} h={20} gx={11} gy={14} f="#9fdcd5" /><rect x="70" y="246" width="60" height="34" fill="#0b4a48" /><path d="M100 246v34" stroke="#fff" /></>,
  'real-estate': (f) => <>
    <rect x="96" y="70" width="84" height="210" fill="#c64f36" /><rect x="156" y="70" width="24" height="210" fill="#9f3522" /><W x={106} y={86} c={2} r={5} w={18} h={22} gx={8} gy={14} />
    <rect x="18" y="180" width="92" height="100" fill="#ffe2d6" /><path d="M8 184 64 132l56 52z" fill="#4a130c" /><rect x="30" y="200" width="24" height="24" fill="#8fd8ff" /><rect x="68" y="226" width="26" height="54" fill="#9f3522" />
    <path d="M30 280v-26M58 280v-26" stroke="#4a130c" strokeWidth="0" /><rect x="96" y="40" width="84" height="30" fill="#4a130c" /><Sign x={138} y={61} t="HOMES" f="#f3b7a4" font={f} s={17} /></>,
  ecommerce: (f) => <>
    <rect x="12" y="130" width="176" height="150" fill="#fff" /><rect x="12" y="96" width="176" height="40" fill="#111" /><Sign y={124} t="STORE" f="#ff8fc4" font={f} s={26} />
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M${12 + i * 22} 136h22v22a11 11 0 0 1-22 0z`} fill={i % 2 ? '#fff' : '#ff4fa0'} stroke="#111" strokeWidth="1" />)}
    <rect x="26" y="186" width="70" height="72" fill="#ffd9ea" /><path d="M48 200h8q5 7 10 0h8l12 10-8 10-6-4v28H50v-28l-6 4-8-10z" fill="#3a49e8" /><rect x="116" y="186" width="54" height="94" fill="#111" /><rect x="124" y="194" width="38" height="86" fill="#ffd9ea" /></>,
  restaurant: (f) => <>
    <rect x="20" y="130" width="160" height="150" fill="#8f2c22" /><path d="M6 134 40 84h120l34 50z" fill="#e88a1a" /><path d="M20 114h160M30 99h140" stroke="#b8620c" strokeWidth="3" />
    <rect x="30" y="140" width="140" height="28" fill="#ffd98a" /><Sign y={161} t="RESTAURANT" f="#6d1f1a" font={f} s={18} />
    <W x={34} y={186} c={2} w={26} h={44} gx={8} /><rect x="116" y="186" width="44" height="94" fill="#3c0f0c" /><circle cx="152" cy="234" r="3" fill="#ffd98a" />
    <path d="M132 84V58h20v26z" fill="#6d1f1a" /><path d="M142 50q-10-10 0-18t0-18" stroke="#fff9" strokeWidth="6" fill="none" strokeLinecap="round" /></>,
  fitness: (f) => <>
    <rect x="12" y="110" width="176" height="170" fill="#18181a" /><rect x="12" y="110" width="176" height="60" fill="#e3150f" /><Sign y={158} t="GYM" font={f} s={46} />
    <g fill="#d8dadd"><rect x="50" y="78" width="100" height="8" /><rect x="40" y="56" width="16" height="52" rx="3" /><rect x="28" y="66" width="12" height="32" rx="3" /><rect x="144" y="56" width="16" height="52" rx="3" /><rect x="160" y="66" width="12" height="32" rx="3" /></g>
    <rect x="26" y="186" width="92" height="66" fill="#ffd23f" /><path d="M72 206a8 8 0 1 1 .1 0M52 200h40M62 252l6-26-8-22M82 252l-6-26 8-22" stroke="#18181a" strokeWidth="6" fill="#18181a" /><rect x="132" y="196" width="42" height="84" fill="#ffd23f" /></>,
  automobile: (f) => <>
    <path d="M4 280V150l24-26h160v156z" fill="#e7ecef" /><path d="M4 150l24-26h160v24z" fill="#101417" /><Sign x={110} y={143} t="SHOWROOM" font={f} s={16} />
    <rect x="16" y="164" width="160" height="104" fill="#8fc9e6" /><path d="M56 164v104M136 164v104" stroke="#e7ecef" strokeWidth="4" /><path d="M16 268l50-104h30L46 268z" fill="#fff5" />
    <path d="M32 252v-16q2-8 16-10l16-16h42l22 16q24 2 26 12v14z" fill="#e23b2e" /><path d="M66 226l10-10h12v10zM93 226v-10h11l13 10z" fill="#101417" /><circle cx="60" cy="252" r="11" fill="#101417" /><circle cx="128" cy="252" r="11" fill="#101417" /><circle cx="60" cy="252" r="4" fill="#ddd" /><circle cx="128" cy="252" r="4" fill="#ddd" /></>,
  travel: (f) => <>
    <rect x="16" y="150" width="168" height="130" fill="#0f8a8c" /><rect x="16" y="150" width="168" height="34" fill="#0a4e52" /><Sign y={174} t="TRAVEL" f="#fff1b8" font={f} s={19} />
    <circle cx="100" cy="98" r="42" fill="#fff1b8" /><path d="M66 96q12-22 28-18t4 18-14 22-18-22zM112 74q22 4 26 22l-14 8-14-12z" fill="#0f8a8c" /><path d="M54 118q50 30 96-34" stroke="#ff6b4a" strokeWidth="5" fill="none" /><path d="M160 68l-18 12 12 10z" fill="#ff6b4a" />
    <rect x="28" y="198" width="66" height="54" fill="#ffb27a" /><path d="M28 252l22-30 14 16 10-12 20 26z" fill="#0a4e52" /><circle cx="78" cy="214" r="7" fill="#fff" /><rect x="118" y="200" width="44" height="80" fill="#fff1b8" /></>,
  construction: (f) => <>
    <g stroke="#ffd23f" strokeWidth="6" fill="none"><path d="M44 280V24M10 40h176M44 24l-28 16M44 24l70 16" /></g><path d="M160 40v46" stroke="#fff" strokeWidth="2" /><rect x="142" y="86" width="36" height="12" fill="#d5542b" />
    {[118, 158, 198, 238].map((y) => <rect key={y} x="72" y={y} width="116" height="9" fill="#c5ccd6" />)}
    {[78, 126, 176].map((x) => <rect key={x} x={x} y="118" width="8" height="162" fill="#98a4b5" />)}<rect x="86" y="207" width="40" height="31" fill="#d5542b" /><rect x="72" y="248" width="116" height="32" fill="#12449c" /><Sign x={130} y={270} t="BUILDERS" font={f} s={18} /></>,
  finance: (f) => <>
    <rect x="28" y="60" width="144" height="220" fill="#f7efc9" /><rect x="132" y="60" width="40" height="220" fill="#ddd09a" /><rect x="20" y="50" width="160" height="12" fill="#15306b" />
    {[44, 72, 100, 128].map((x) => <path key={x} d={`M${x} 280V126h16v154z`} fill="#15306b" opacity=".9" />)}<rect x="28" y="84" width="144" height="34" fill="#15306b" /><Sign y={107} t="FINANCE" f="#fff3a1" font={f} s={20} />
    <circle cx="100" cy="30" r="20" fill="#e6b325" /><Sign y={38} t="₹" f="#15306b" s={22} font="sans-serif" /></>,
  'digital-agency': (f) => <>
    <rect x="20" y="96" width="110" height="184" fill="#ff9a1f" /><rect x="110" y="140" width="76" height="140" fill="#d61f7a" /><circle cx="60" cy="140" r="20" fill="#fff" /><circle cx="60" cy="140" r="9" fill="#5b0b4a" /><path d="M96 124h22v32H96z" fill="#0fae7a" />
    <path d="M64 92l60-34v52z" fill="#5b0b4a" /><rect x="46" y="78" width="22" height="20" fill="#fff" /><path d="M134 66l20-12M136 84h26M134 102l20 12" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
    <rect x="20" y="182" width="166" height="34" fill="#5b0b4a" /><Sign x={103} y={206} t="AGENCY" f="#ffd23f" font={f} s={19} /><rect x="36" y="228" width="34" height="52" fill="#5b0b4a" /><W x={126} y={230} c={2} w={20} h={24} /></>,
}

export const Building = ({ d }) => <svg viewBox="0 0 200 280" aria-hidden="true">{B[d.slug](d.font)}</svg>

export default function Street() {
  const ref = useRef()
  const move = (n) => ref.current.scrollBy({ left: n * ref.current.clientWidth * 0.75, behavior: 'smooth' })
  return (
    <div className="street">
      <svg className="clouds" viewBox="0 0 1400 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <g fill="#fff"><path d="M90 150a34 34 0 0 1 4-68 52 52 0 0 1 98-14 40 40 0 0 1 14 82z" opacity=".95" /><path d="M610 120a26 26 0 0 1 3-52 40 40 0 0 1 75-10 31 31 0 0 1 10 62z" opacity=".7" /><path d="M1090 170a38 38 0 0 1 4-76 58 58 0 0 1 110-15 45 45 0 0 1 15 91z" opacity=".95" /></g>
        <path d="M0 260V200h70v-40h60v50h90v-80h50v80h130v-50h80v60h110v-90h60v90h120v-46h90v46h110v-80h70v80h90v-40h80v40h70v-60h80v60h60v80z" fill="#3e74e8" />
      </svg>
      <ul ref={ref} tabIndex="0" aria-label="Street of demo websites">
        {industries.map((d, i) => (
          <li key={d.slug}>
            <a href={'#' + d.slug}><Building d={d} /><span>{d.name}</span></a>
            {i % 3 === 1 && <svg className="tree" viewBox="-30 200 60 80" aria-hidden="true"><Tree x={0} /></svg>}
          </li>
        ))}
      </ul>
      <div className="walk">
        <button onClick={() => move(-1)} aria-label="Walk back along the street"><ArrowLeft /></button>
        <button onClick={() => move(1)} aria-label="Walk further along the street"><ArrowRight /></button>
      </div>
    </div>
  )
}
