import { Art } from './art1.jsx'
/* Scenes for demos 9 to 15 */
const Grad = ({ id, a, b }) => <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>
const n = (k, f) => Array.from({ length: k }, (_, i) => f(i))

export const FoodArt = () => {
  const Bowl = ({ x, y, c, d, children }) => <g transform={`translate(${x} ${y})`}><ellipse cx="6" cy="12" rx="74" ry="72" fill="#0003" /><circle r="72" fill="#d7a24a" /><circle r="62" fill="#8a5a1c" /><circle r="58" fill={c} /><path d="M-44-20q40-40 86-8" stroke={d} strokeWidth="9" fill="none" strokeLinecap="round" />{children}</g>
  return (
    <Art>
      <rect width="1200" height="700" fill="#6d1f1a" />{n(9, (i) => <path key={i} d={`M0 ${i * 88}h1200`} stroke="#5a1713" strokeWidth="5" />)}
      <path d="M70 380Q180 60 620 70t530 250q-90 300-540 310T70 380z" fill="#3b0f0c" opacity=".5" transform="translate(10 22)" />
      <path d="M70 370Q180 50 620 60t530 250q-90 300-540 310T70 370z" fill="#3f8f3a" /><path d="M70 370Q600 300 1150 310q-90 300-540 310T70 370z" fill="#357c32" />
      <path d="M70 370q540-74 1080-60" stroke="#a9d37a" strokeWidth="9" fill="none" />{n(17, (i) => <path key={i} d={`M${150 + i * 58} ${358 - i * 3}q30-120 90-${220 - Math.abs(i - 8) * 12}M${150 + i * 58} ${360 - i * 3}q30 100 80 ${200 - Math.abs(i - 7) * 12}`} stroke="#58a84c" strokeWidth="3" fill="none" />)}
      <ellipse cx="600" cy="400" rx="210" ry="120" fill="#0002" /><path d="M410 390q20-120 190-124t190 124q-40 96-190 96t-190-96z" fill="#fff9ec" />{n(46, (i) => <ellipse key={i} cx={440 + (i * 71) % 320} cy={310 + (i * 43) % 150} rx="11" ry="4" fill="#e9dcc0" transform={`rotate(${(i * 47) % 90 - 45} ${440 + (i * 71) % 320} ${310 + (i * 43) % 150})`} />)}
      <path d="M520 312q70-50 150 0-10 46-80 44t-70-44z" fill="#f0a81d" /><circle cx="590" cy="318" r="6" fill="#6d1f1a" /><circle cx="630" cy="330" r="6" fill="#6d1f1a" />
      <Bowl x={310} y={230} c="#d5541b" d="#ff9a4a"><path d="M-16 10q14-22 30 0t-14 22z" fill="#3f8f3a" /></Bowl><Bowl x={470} y={150} c="#f2c230" d="#fff0a0"><circle cx="14" cy="14" r="9" fill="#a8261b" /><circle cx="-16" cy="22" r="7" fill="#3f8f3a" /></Bowl><Bowl x={650} y={140} c="#8f2415" d="#d4553c"><rect x="-20" y="-6" width="26" height="22" fill="#fff3da" /><rect x="8" y="12" width="24" height="20" fill="#fff3da" /></Bowl><Bowl x={830} y={160} c="#fffaf0" d="#fff"><path d="M-10 0q20-12 30 8" stroke="#3f8f3a" strokeWidth="6" fill="none" /></Bowl><Bowl x={980} y={250} c="#5c8f2e" d="#a7cf5b" />
      <g><circle cx="250" cy="430" r="74" fill="#e9b765" /><circle cx="250" cy="430" r="74" fill="none" stroke="#c98a33" strokeWidth="7" /><circle cx="230" cy="410" r="10" fill="#c98a33" /><circle cx="274" cy="444" r="13" fill="#c98a33" /><circle cx="240" cy="462" r="7" fill="#c98a33" /></g>
      <circle cx="900" cy="440" r="42" fill="#a65a1e" /><circle cx="960" cy="410" r="42" fill="#b9692a" /><circle cx="972" cy="486" r="42" fill="#8f4a16" /><path d="M1030 370q60 0 40 60-40 20-70-10z" fill="#c4dd3c" /><path d="M340 540q50-30 96 6M352 560q44-20 80 8" stroke="#e23b2e" strokeWidth="13" fill="none" strokeLinecap="round" />
    </Art>
  )
}

export const GymArt = () => (
  <Art>
    <rect width="1200" height="700" fill="#e3150f" /><path d="M700 0h500v700H380z" fill="#111" />
    <path d="M0 640h1200v60H0z" fill="#000" />
    <g transform="translate(610 640)">
      <path d="M-330-372h660" stroke="#e6e6e6" strokeWidth="16" /><path d="M-330-379h660v5h-660z" fill="#fff" />
      {[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}><rect x="250" y="-512" width="42" height="280" rx="10" fill="#2a2a2c" /><rect x="292" y="-482" width="34" height="220" rx="9" fill="#ffd23f" /><rect x="326" y="-452" width="26" height="160" rx="8" fill="#2a2a2c" /><rect x="250" y="-512" width="12" height="280" fill="#555" /><rect x="352" y="-390" width="30" height="36" fill="#cfcfcf" /></g>)}
      <path d="M-60-190h120l70 80-30 110h-46l14-96-68-40-68 40 14 96h-46l-30-110z" fill="#fff" /><path d="M0-190h60l70 80-30 110H54l14-96L0-136z" fill="#c9c9c9" />
      <path d="M-102 0h60v16h-74zM102 0H42v16h74z" fill="#ffd23f" />
      <path d="M-74-330q74-34 148 0l-16 150H-58z" fill="#fff" /><path d="M0-347q40 0 74 17l-16 150H0z" fill="#d2d2d2" />
      <path d="M-66-318l-90-10 24-54M66-318l90-10-24-54" stroke="#8a5230" strokeWidth="40" fill="none" strokeLinejoin="round" strokeLinecap="round" /><circle cx="-132" cy="-374" r="25" fill="#7a4426" /><circle cx="132" cy="-374" r="25" fill="#7a4426" />
      <rect x="-24" y="-376" width="48" height="50" fill="#7a4426" /><ellipse cy="-412" rx="42" ry="50" fill="#8a5230" /><path d="M-44-416q0-56 44-56t44 56q-14-20-44-20t-44 20z" fill="#111" /><path d="M-24-408h16M8-408h16" stroke="#111" strokeWidth="6" /><path d="M-12-384h24" stroke="#4b2414" strokeWidth="6" />
    </g>
    {n(7, (i) => <circle key={i} cx={120 + i * 40} cy={90 + (i % 2) * 34} r={5 + (i % 3) * 3} fill="#fff" opacity=".7" />)}
  </Art>
)

/* Car side view; body colour is a prop so the showroom can repaint it */
export const Car = ({ c = '#d5261c', kind = 'suv' }) => {
  const body = {
    suv: ['M62 250q-16-70 0-116l24-84q8-26 38-28h300q34 0 52 20l66 84q100 10 128 32 24 24 18 92z', 'M96 124l18-62q4-14 20-14h92v76zM242 48h146v76H242zM404 48h26q18 0 28 12l50 64H404z'],
    sedan: ['M44 252q-8-50 14-66 60-22 150-26l76-52q22-14 52-14h110q34 0 58 20l58 46q96 8 124 26 26 18 20 66z', 'M264 160l54-38q12-8 30-8h42v46zM408 114h40q22 0 38 14l38 32H408z'],
    hatch: ['M80 250q-16-56 8-86 24-18 70-22l66-58q18-14 46-14h130q30 0 52 24l46 50q74 10 98 32 22 20 16 74z', 'M208 144l48-42q10-8 24-8h46v50zM344 94h52q20 0 32 14l32 36H344z'],
  }[kind]
  const [a, b] = { suv: [180, 554], sedan: [170, 562], hatch: [184, 500] }[kind]
  return (
    <g><ellipse cx="370" cy="300" rx="340" ry="16" fill="#0003" /><path d={body[0]} fill={c} /><path d={body[1]} fill="#1c2a33" /><path d={body[1]} fill="#fff" opacity=".12" transform="translate(6 -4)" />
      <path d="M64 226h610v26H60z" fill="#0004" /><path d="M96 186q260-26 560 0" stroke="#fff6" strokeWidth="5" fill="none" />
      <path d={kind === 'suv' ? 'M396 132v106M234 132v60M120 26h300' : 'M390 160v78M250 164q-10 30-4 74'} stroke="#0005" strokeWidth="4" fill="none" />{kind === 'suv' && <path d="M130 14h290" stroke="#39434a" strokeWidth="8" strokeLinecap="round" />}<rect x="404" y="178" width="32" height="7" rx="3" fill="#fff8" />
      {[a, b].map((x) => <g key={x}><circle cx={x} cy="250" r="56" fill="#14181b" /><circle cx={x} cy="250" r="36" fill="#cfd6da" />{n(5, (i) => <path key={i} d={`M${x} 250l-6-34h12z`} fill="#59646b" transform={`rotate(${i * 72} ${x} 250)`} />)}<circle cx={x} cy="250" r="8" fill="#14181b" /></g>)}
      <path d={kind === 'hatch' ? 'M588 180h26l4 18h-36z' : 'M650 184h34l6 18h-46z'} fill="#fff6cf" /><path d={kind === 'hatch' ? 'M82 172h16v26H78z' : 'M60 190h20v24H56z'} fill="#ff5a4a" /></g>
  )
}
export const CarArt = ({ c, kind }) => (
  <Art>
    <defs><Grad id="v1" a="#dfe6ea" b="#a9b5bc" /><Grad id="v2" a="#8d9aa2" b="#c6cfd4" /></defs>
    <rect width="1200" height="700" fill="url(#v1)" />{n(6, (i) => <path key={i} d={`M${120 + i * 180} 0h90l-60 430h-30z`} fill="#fff" opacity=".45" />)}
    <path d="M0 430h1200v270H0z" fill="url(#v2)" /><ellipse cx="600" cy="560" rx="560" ry="100" fill="#e9eef0" /><ellipse cx="600" cy="574" rx="560" ry="100" fill="#fff" opacity=".35" />
    <g transform="translate(140 164) scale(1.25)"><Car c={c} kind={kind} /></g>
  </Art>
)

export const TravelArt = () => (
  <Art>
    <defs><Grad id="t1" a="#ffb45e" b="#fff1b8" /><Grad id="t2" a="#3cb3ae" b="#0f6b6f" /></defs>
    <rect width="1200" height="700" fill="url(#t1)" /><circle cx="830" cy="200" r="96" fill="#ff6b4a" />
    <path d="M0 380 190 190l110 100 160-200 190 220 130-120 170 160 110-90 140 130v310H0z" fill="#e59a6a" /><path d="M460 90l-70 88 40-10 34 30 30-34 44 18z" fill="#fff8e4" />
    <path d="M0 460q150-120 320-60t300-30 300 10 280-50v370H0z" fill="#2a8f86" /><path d="M0 520q240-90 480-20t720-40v240H0z" fill="#12726f" />
    <path d="M330 700Q540 560 500 500q-20-40 80-70 40 40 100 90t240 180z" fill="url(#t2)" /><path d="M470 640h130M560 600h90M640 660h120" stroke="#d6f4ea" strokeWidth="5" strokeLinecap="round" />
    <g transform="translate(620 600)"><path d="M-120 0h250q-20 44-60 44H-70q-40 0-50-44z" fill="#4a1d10" /><path d="M-80 0q0-78 80-78t90 78z" fill="#e8c07a" /><path d="M-60-20q0-44 60-44M-20 0v-74M36 0v-70" stroke="#a67a35" strokeWidth="5" fill="none" /></g>
    {[[90, 1.1], [1090, 1.35], [980, 0.8]].map(([x, s]) => <g key={x} transform={`translate(${x} 700) scale(${s})`} fill="#063d40"><path d="M-9 0q14-140-8-270h16q24 130 14 270z" /><path d="M-8-268q-80-50-140 14 70-26 140-8zM-8-268q-30-84-104-86 66 30 100 90zM-8-268q30-84 104-82-62 26-96 88zM-8-268q84-44 134 22-66-32-134-16zM-8-268q60 14 70 92-30-60-74-84zM-8-268q-60 14-74 92 34-60 78-84z" /></g>)}
    <path d="M250 150q18-20 34 0 16-20 34 0M330 200q14-16 26 0 14-16 26 0" stroke="#7a3a1c" strokeWidth="6" fill="none" />
  </Art>
)

/* A six-storey building in stages; done = 0 to 100 */
export const Tower = ({ done = 100 }) => {
  const floors = Math.floor(Math.max(0, done - 15) / 10), fin = Math.max(0, done - 65) / 35
  return (
    <g>
      <path d="M0 600h1200v100H0z" fill="#0d3479" /><path d="M0 600h1200" stroke="#fff" strokeWidth="5" />
      <path d="M430 600h380v44H430z" fill={done > 5 ? '#c5ccd6' : 'none'} stroke="#fff" strokeWidth="3" strokeDasharray={done > 5 ? '0' : '10 8'} />
      <path d="M450 130h340v470H450z" fill="none" stroke="#8fb4ff" strokeWidth="3" strokeDasharray="10 10" />
      {n(6, (i) => i < floors && (
        <g key={i} transform={`translate(0 ${600 - (i + 1) * 78})`}>
          {[450, 550, 670, 770].map((x) => <rect key={x} x={x} width="20" height="78" fill="#c5ccd6" />)}<rect x="440" width="360" height="12" fill="#eef1f5" />
          {fin * 6 > i && <><rect x="450" y="12" width="340" height="66" fill="#f5e9da" /><rect x="700" y="12" width="90" height="66" fill="#d9c5ab" /><rect x="474" y="22" width="60" height="42" fill="#5cc3f2" /><rect x="556" y="22" width="60" height="42" fill="#5cc3f2" /><rect x="638" y="22" width="44" height="56" fill="#d5542b" /><rect x="720" y="22" width="48" height="42" fill="#3f8fb8" /></>}
        </g>
      ))}
      {done < 98 && <g stroke="#ffd23f" strokeWidth="9" fill="none"><path d="M890 600V60M930 600V60M890 60h40M890 120l40 60-40 60 40 60-40 60 40 60-40 60 40 60M890 60l20-40 20 40" /><path d="M430 60h640M910 20L560 60M910 20l130 40" /><path d="M1010 64h60v40h-60z" fill="#ffd23f" /><path d={`M560 64v${Math.max(30, 380 - floors * 66)}`} stroke="#fff" strokeWidth="4" /><rect x="524" y={64 + Math.max(30, 380 - floors * 66)} width="72" height="16" fill="#d5542b" stroke="none" /></g>}
      {done >= 98 && <g fill="#3fae6a"><circle cx="380" cy="556" r="40" /><circle cx="860" cy="550" r="46" /><circle cx="930" cy="570" r="32" /><path d="M376 560h8v44h-8zM856 556h8v48h-8z" fill="#5b3420" /></g>}
    </g>
  )
}
export const BuildArt = ({ done = 62 }) => (
  <Art>
    <rect width="1200" height="700" fill="#12449c" /><g stroke="#2f62bd" strokeWidth="1.500">{n(24, (i) => <path key={i} d={`M${i * 50} 0v700`} />)}{n(14, (i) => <path key={i} d={`M0 ${i * 50}h1200`} />)}</g>
    <g stroke="#cfe0ff" strokeWidth="3" fill="none"><path d="M330 130v470M318 130h24M318 600h24M450 90h340M450 80v20M790 80v20" /></g>
    <Tower done={done} />
  </Art>
)

export const FinanceArt = () => (
  <Art>
    <rect width="1200" height="700" fill="#fff3a1" />{n(13, (i) => <path key={i} d={`M0 ${70 + i * 52}h1200`} stroke="#9db8e8" strokeWidth="3" />)}<path d="M150 0v700M162 0v700" stroke="#e2574c" strokeWidth="3" />
    {[90, 150, 205, 275, 350, 440].map((h, i) => <g key={h}><rect x={240 + i * 120} y={590 - h} width="84" height={h} fill="#15306b" /><path d={`M${240 + i * 120} ${590 - h}h84`} stroke="#e2574c" strokeWidth="10" /></g>)}
    <path d="M220 590h740" stroke="#15306b" strokeWidth="6" /><path d="M250 470Q560 430 900 110" stroke="#e2574c" strokeWidth="11" fill="none" strokeLinecap="round" /><path d="M920 90l-52 14 36 40z" fill="#e2574c" />
    <g transform="translate(1040 420)"><circle r="104" cx="6" cy="10" fill="#0002" /><circle r="104" fill="#e6b325" /><circle r="84" fill="none" stroke="#b9870c" strokeWidth="6" /><path d="M-34-46h70M-34-20h70M-34-46q50 0 50 28t-46 28l44 44" stroke="#15306b" strokeWidth="13" fill="none" /></g>
    <g transform="translate(985 60) rotate(28)"><rect width="34" height="240" fill="#e2574c" /><rect width="12" height="240" fill="#f2857b" /><path d="M0 240h34l-17 46z" fill="#f3d3a8" /><path d="M11 270h12l-6 16z" fill="#15306b" /><rect y="-26" width="34" height="26" fill="#15306b" /></g>
  </Art>
)

export const AgencyArt = () => (
  <Art>
    <rect width="1200" height="700" fill="#ff9a1f" /><circle cx="250" cy="620" r="270" fill="#d61f7a" /><path d="M760 0h440v420z" fill="#0fae7a" /><path d="M700 700q180-240 500-190v190z" fill="#5b0b4a" />
    <path d="M430 210q150-120 330-20 170 110 60 280-130 150-330 90-210-90-150-240 24-70 90-110z" fill="#ffd23f" /><path d="M640 160q190 40 210 180 0 160-190 240 120-170 80-260-30-90-100-160z" fill="#ff6a2a" /><path d="M590 186q-20-70 30-110 30 50-4 112z" fill="#5b0b4a" /><path d="M620 120q70-90 190-50-60 90-190 50z" fill="#0b7a55" />
    <g transform="translate(500 330)"><circle r="46" fill="#fff" /><circle r="22" cx="10" cy="4" fill="#5b0b4a" /><circle cx="150" r="46" fill="#fff" /><circle cx="160" cy="4" r="22" fill="#5b0b4a" /><path d="M-10 90h170q-14 84-86 84T-10 90z" fill="#5b0b4a" /><path d="M8 90h134v22H8z" fill="#fff" /><path d="M36 154q40-34 80 0-40 40-80 0z" fill="#d61f7a" /></g>
    <g transform="translate(230 330) rotate(-16)"><path d="M0-46 170-120v220L0 40z" fill="#fff" /><rect x="-46" y="-46" width="50" height="86" fill="#5b0b4a" /><path d="M-20 40h40l14 70H0z" fill="#5b0b4a" /><path d="M170-120q36 110 0 220z" fill="#ffd23f" /></g>
    <g stroke="#fff" strokeWidth="14" strokeLinecap="round"><path d="M930 240l80-50M950 320h100M930 400l76 44" /></g>
  </Art>
)
