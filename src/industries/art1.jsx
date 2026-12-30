/* Scenes for demos 1 to 8. Replace any of these with a real photograph when a client signs up. */
export const Art = ({ children, fit = 'xMidYMid slice', box = '0 0 1200 700' }) => (
  <svg className="art" viewBox={box} preserveAspectRatio={fit} aria-hidden="true">{children}</svg>
)
const Grad = ({ id, a, b, m }) => (
  <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop stopColor={a} />{m && <stop offset=".55" stopColor={m} />}<stop offset="1" stopColor={b} /></linearGradient>
)
const grid = (c, r, f) => Array.from({ length: c * r }, (_, i) => f(i % c, Math.floor(i / c), i))

const Palm = ({ x, y, s = 1, flip, c = '#1d0b22' }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} fill={c}>
    <path d="M-7 0Q10-130 44-236l9 3Q26-120 10 0z" />
    <path d="M48-236q-70-52-140 6 70-28 140-2zM48-236q-40-86-116-84 72 24 112 88zM48-236q10-90 88-104-52 40-80 106zM48-236q70-60 134-8-64-16-132 12zM48-236q74 0 92 78-34-56-94-72zM48-236q-62 8-82 76 34-48 86-70z" />
  </g>
)

export const HotelArt = () => (
  <Art>
    <defs><Grad id="h1" a="#4b1c52" m="#d9607a" b="#ffc48f" /><Grad id="h2" a="#e8808a" b="#4a1b4f" /><Grad id="h3" a="#f4a58c" b="#7a2f66" /></defs>
    <rect width="1200" height="420" fill="url(#h1)" /><circle cx="760" cy="350" r="92" fill="#fff0cf" /><circle cx="760" cy="350" r="140" fill="#fff0cf" opacity=".18" />
    <path d="M0 400q120-70 260-40t240 40zM880 400q130-90 320-70v90z" fill="#8a3a68" />
    <rect y="398" width="1200" height="302" fill="url(#h2)" />
    {[410, 428, 450, 478, 512].map((y, i) => <rect key={y} x={700 - i * 26} y={y} width={120 + i * 52} height={6 + i} rx="4" fill="#ffe4bd" opacity={0.9 - i * 0.13} />)}
    <path d="M820 700V420h380v280z" fill="#3a1440" />
    <path d="M770 424 1000 318l240 106z" fill="#200a26" /><path d="M850 330 1010 256l190 74z" fill="#2b1032" /><rect x="880" y="330" width="320" height="50" fill="#4a1b4f" />
    {grid(5, 1, (i) => <rect key={i} x={896 + i * 62} y="338" width="40" height="34" fill="#ffcf7d" />)}
    {grid(4, 2, (i, j) => <g key={i + '-' + j}><rect x={850 + i * 90} y={446 + j * 96} width="66" height="70" fill="#ffcf7d" /><path d={`M${850 + i * 90} ${446 + j * 96}h16v70h-16z`} fill="#c97a50" /><rect x={844 + i * 90} y={508 + j * 96} width="78" height="10" fill="#200a26" /></g>)}
    <path d="M0 700v-70q300-50 620-20t580 20v70z" fill="#1d0b22" /><path d="M300 662q240-46 470 0-100 38-250 38T300 662z" fill="url(#h3)" /><path d="M420 660h200M480 676h110" stroke="#ffe4bd" strokeWidth="4" opacity=".7" strokeLinecap="round" />
    <Palm x={150} y={690} s={1.7} /><Palm x={50} y={700} s={1.25} /><Palm x={790} y={680} s={1.1} flip />
    <path d="M226 650h110l-12 12h-90zM240 662v20M322 662v20M226 650l-22-34" stroke="#ffcf9e" strokeWidth="6" fill="#ffcf9e" />
  </Art>
)

const Kid = ({ x, y, c, h, sk = '#a96b42', bag = '#e5432d', s = 1, girl }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-34" y="-128" width="24" height="60" rx="10" fill={bag} />
    <path d="M-14-60v60M14-60v60" stroke={girl ? sk : '#1c2f6b'} strokeWidth="16" /><path d="M-24-4h20v10h-24zM6-4h20v10H4z" fill="#15214d" />
    <path d={girl ? 'M-20-90h40l16 50h-72z' : 'M-22-90h44v36h-44z'} fill="#1c2f6b" /><rect x="-24" y="-142" width="48" height="60" rx="14" fill={c} />
    <path d="M22-132l34-40" stroke={sk} strokeWidth="13" strokeLinecap="round" /><path d="M-20-130l-14 44" stroke={sk} strokeWidth="13" strokeLinecap="round" />
    <circle cy="-168" r="27" fill={sk} /><path d="M-28-170a28 28 0 0 1 56 0q-20-14-34-14t-22 14z" fill={h} />{girl && <><circle cx="-30" cy="-160" r="11" fill={h} /><circle cx="30" cy="-160" r="11" fill={h} /></>}
    <circle cx="-9" cy="-165" r="3" fill="#15214d" /><circle cx="10" cy="-165" r="3" fill="#15214d" /><path d="M-8-154q9 8 17 0" stroke="#15214d" strokeWidth="3" fill="none" />
  </g>
)
export const SchoolArt = () => (
  <Art>
    <rect width="1200" height="700" fill="#5cc3f2" /><circle cx="1010" cy="130" r="70" fill="#ffc928" />
    <g fill="#fff"><path d="M150 180a34 34 0 0 1 4-68 52 52 0 0 1 98-14 40 40 0 0 1 14 82zM740 120a22 22 0 0 1 3-44 34 34 0 0 1 64-9 26 26 0 0 1 9 53z" /></g>
    <path d="M0 520q300-120 620-50t580-30v260H0z" fill="#3fb76a" />
    <rect x="300" y="290" width="600" height="230" fill="#ff7d45" /><rect x="700" y="290" width="200" height="230" fill="#e96a35" /><path d="M280 290h640l-30-44H310z" fill="#1c2f6b" />
    <rect x="510" y="200" width="180" height="320" fill="#fff3d0" /><path d="M490 204 600 118l110 86z" fill="#e5432d" /><circle cx="600" cy="236" r="28" fill="#1c2f6b" /><path d="M600 218v18h13" stroke="#fff" strokeWidth="5" fill="none" />
    <path d="M600 118V50h64l-14 16 14 16h-64" fill="#ffc928" stroke="#1c2f6b" strokeWidth="5" />
    {grid(3, 2, (i, j) => <g key={i + '-' + j}><rect x={324 + i * 60} y={312 + j * 96} width="44" height="60" fill="#d8f1ff" /><rect x={716 + i * 60} y={312 + j * 96} width="44" height="60" fill="#d8f1ff" /></g>)}
    <path d="M556 520V410a44 44 0 0 1 88 0v110z" fill="#1c2f6b" /><path d="M556 520h88l130 180H400z" fill="#ffe7a3" />
    <Kid x={240} y={650} c="#fff" h="#231815" girl s={1.35} /><Kid x={400} y={672} c="#fff" h="#231815" sk="#8a5230" bag="#ffc928" s={1.2} /><Kid x={860} y={660} c="#fff" h="#3a2218" sk="#c78a5c" bag="#5cc3f2" s={1.3} /><Kid x={1030} y={680} c="#fff" h="#231815" sk="#8a5230" girl s={1.15} />
    <g><rect x="80" y="430" width="14" height="120" fill="#7a4a26" /><circle cx="87" cy="400" r="66" fill="#23935a" /><rect x="1120" y="410" width="14" height="140" fill="#7a4a26" /><circle cx="1127" cy="380" r="76" fill="#23935a" /></g>
  </Art>
)

export const CollegeArt = () => (
  <Art>
    <defs><Grad id="c1" a="#f3cdb0" b="#fbeee0" /></defs>
    <rect width="1200" height="700" fill="url(#c1)" /><path d="M0 470q160-110 330-70t330-60 540 70v290H0z" fill="#d79a86" />
    <rect x="180" y="330" width="840" height="230" fill="#b23a49" /><rect x="180" y="316" width="840" height="18" fill="#fff6ea" />
    <path d="M430 330 600 220l170 110z" fill="#fff6ea" /><path d="M478 318l122-78 122 78z" fill="#7a1626" /><rect x="430" y="330" width="340" height="230" fill="#c9505d" />
    <path d="M520 214a80 80 0 0 1 160 0z" fill="#7a1626" /><rect x="510" y="206" width="180" height="14" fill="#fff6ea" /><rect x="586" y="96" width="28" height="42" fill="#fff6ea" /><path d="M582 98l18-46 18 46z" fill="#d9a441" />
    {[448, 506, 564, 622, 680, 738].map((x) => <g key={x}><rect x={x - 10} y="344" width="26" height="200" fill="#fff6ea" /><rect x={x + 8} y="344" width="8" height="200" fill="#e2cdb6" /></g>)}
    {grid(4, 2, (i, j) => <g key={i + '-' + j} fill="#4b0c17">{[206, 798].map((o) => <path key={o} d={`M${o + i * 54} ${410 + j * 104}v-40a17 17 0 0 1 34 0v40z`} />)}</g>)}
    <rect x="410" y="544" width="380" height="12" fill="#fff6ea" /><rect x="390" y="556" width="420" height="12" fill="#ead8c3" /><rect x="370" y="568" width="460" height="12" fill="#fff6ea" />
    <path d="M0 580h1200v120H0z" fill="#5d8a4a" /><path d="M430 580h340l170 120H260z" fill="#f0dcc4" />
    {[60, 130, 1060, 1140].map((x, i) => <g key={x}><rect x={x - 6} y="500" width="12" height="100" fill="#5b3420" /><ellipse cx={x} cy="450" rx="42" ry={86 + i * 5} fill="#3f6d38" /><path d={`M${x} ${364}q46 86 0 172z`} fill="#0003" /></g>)}
    {[[350, '#7a1626'], [385, '#1f3b63'], [850, '#d9a441'], [600, '#1f3b63']].map(([x, c]) => <g key={x} transform={`translate(${x} 660)`}><path d="M-8-26v36M8-26v36" stroke="#33222a" strokeWidth="9" /><rect x="-15" y="-70" width="30" height="48" rx="8" fill={c} /><circle cy="-84" r="13" fill="#8a5230" /><path d="M-14-86a14 14 0 0 1 28 0z" fill="#231815" /><rect x="8" y="-54" width="18" height="24" fill="#fff6ea" /></g>)}
  </Art>
)

const Gear = ({ x, y, r, n = 14, f, k = '#c9ccca' }) => (
  <g transform={`translate(${x} ${y})`}>
    {Array.from({ length: n }, (_, i) => <rect key={i} x={-r * 0.12} y={-r * 1.17} width={r * 0.24} height={r * 0.3} fill={f} transform={`rotate(${(i * 360) / n})`} />)}
    <circle r={r} fill={f} /><circle r={r * 0.8} fill="#0002" /><circle r={r * 0.72} fill={f} />
    {[0, 60, 120, 180, 240, 300].map((a) => <circle key={a} cx={r * 0.48} r={r * 0.13} fill={k} transform={`rotate(${a})`} />)}<circle r={r * 0.24} fill="#141414" /><circle r={r * 0.12} fill={k} />
  </g>
)
export const IndustrialArt = () => (
  <Art>
    <defs><Grad id="i1" a="#ffdf5a" b="#ff6a1f" /></defs>
    <rect width="1200" height="700" fill="#c9ccca" /><path d="M0 0h1200v90H0z" fill="#3a4146" />{grid(12, 1, (i) => <path key={i} d={`M${i * 100} 90l50-70 50 70`} stroke="#6b747a" strokeWidth="10" fill="none" />)}
    {[90, 330, 570, 810, 1050].map((x) => <rect key={x} x={x} y="120" width="130" height="190" fill="#e9eceb" />)}<rect y="90" width="1200" height="20" fill="#ffd23f" />
    <path d="M690 110v90M740 110v90" stroke="#141414" strokeWidth="6" /><rect x="650" y="90" width="130" height="34" fill="#d7261e" />
    <path d="M620 200h190l-26 150H646z" fill="#4a5257" /><path d="M716 200h94l-26 150h-68z" fill="#30373b" /><ellipse cx="715" cy="200" rx="95" ry="18" fill="url(#i1)" />
    <path d="M622 214q-46 40-40 250h26q-6-190 30-226z" fill="url(#i1)" /><circle cx="596" cy="470" r="90" fill="#ffb03a" opacity=".25" />
    <path d="M500 462h190v72H500z" fill="#30373b" /><rect x="516" y="458" width="158" height="14" fill="url(#i1)" />
    <rect y="534" width="1200" height="166" fill="#7d868b" /><rect y="534" width="1200" height="16" fill="#141414" />{grid(16, 1, (i) => <circle key={i} cx={40 + i * 76} cy="574" r="24" fill="#3a4146" stroke="#c9ccca" strokeWidth="6" />)}
    <Gear x={210} y={430} r={150} f="#d7261e" /><Gear x={420} y={300} r={84} n={10} f="#59626a" /><Gear x={1000} y={450} r={92} n={12} f="#59626a" />
    {[[870, 0], [905, 4]].map(([x]) => <g key={x}><rect x={x} y="500" width="26" height="34" fill="#e9eceb" /></g>)}
    <path d="M0 640h1200v60H0z" fill="#ffd23f" />{grid(16, 1, (i) => <path key={i} d={`M${i * 80} 700l40-60h40l-40 60z`} fill="#141414" />)}
  </Art>
)

export const ItArt = () => {
  const Slab = ({ y, a, b, c, children }) => <g transform={`translate(600 ${y})`}><path d="M0-130 330 0 0 130-330 0z" fill={a} /><path d="M-330 0 0 130v44L-330 44z" fill={b} /><path d="M330 0 0 130v44L330 44z" fill={c} />{children}</g>
  return (
    <Art>
      <rect width="1200" height="700" fill="#1b1464" /><path d="M0 0h420L0 420zM1200 700H820l380-380z" fill="#251c86" />
      <g stroke="#ff7ac6" strokeWidth="5" fill="none"><path d="M270 520v-330M930 520V190M600 660V320" strokeDasharray="4 16" strokeLinecap="round" /></g>
      <Slab y={520} a="#5145ec" b="#3a2fc4" c="#2c2399"><g fill="#8fd8ff">{[-150, -50, 50, 150].map((x) => <path key={x} d={`M${x}-34l54 21v26l-54 21-54-21v-26z`} opacity=".85" />)}</g></Slab>
      <Slab y={360} a="#8fd8ff" b="#5cb4e8" c="#3f93cc"><path d="M-170 0-70-40 30 0-70 40zM60 0l80-32 80 32-80 32z" fill="#1b1464" /><path d="M-30 46 0 34l30 12-30 12z" fill="#fff" /></Slab>
      <Slab y={200} a="#fff" b="#d9d6f5" c="#b9b4ea"><path d="M-200-10 0-90l200 80-0 0L0 70z" fill="#ff7ac6" /><path d="M-130-14-20-58M-90 4 20-40M-50 20 60-24" stroke="#1b1464" strokeWidth="10" /></Slab>
      {[[150, 210, '#ff7ac6'], [1050, 180, '#8fd8ff'], [180, 480, '#8fd8ff'], [1030, 470, '#ff7ac6']].map(([x, y, c]) => <g key={x + y}><path d={`M${x} ${y - 40}l60 24v44l-60 24-60-24v-44z`} fill={c} /><path d={`M${x} ${y + 8}v44l60-24v-44z`} fill="#0003" /><path d={`M${x < 600 ? x + 60 : x - 60} ${y + 6}L${x < 600 ? 330 : 870} ${y + 40}`} stroke={c} strokeWidth="4" /></g>)}
    </Art>
  )
}

export const HealthArt = () => (
  <Art>
    <rect width="1200" height="700" fill="#bfe9e1" /><circle cx="600" cy="350" r="310" fill="#d9f3ee" />
    <g fill="#0c8f86"><rect y="620" width="1200" height="80" /></g>
    <rect x="70" y="150" width="250" height="180" fill="#fff" /><path d="M195 150v180M70 240h250" stroke="#9fdcd5" strokeWidth="10" /><path d="M900 120h230v250H900z" fill="#fff" /><path d="M920 250h36l16-60 26 120 24-90 14 30h70" stroke="#e2383f" strokeWidth="9" fill="none" strokeLinejoin="round" /><rect x="900" y="330" width="230" height="40" fill="#0b4a48" />
    {/* doctor */}
    <path d="M400 640V400q0-70 80-78h110q80 8 80 78v240z" fill="#fff" /><path d="M490 322l45 90 45-90z" fill="#0c8f86" /><path d="M535 412v228" stroke="#c9dedb" strokeWidth="5" /><path d="M585 330l-50 82 28 40 46-118zM485 330l50 82-28 40-46-118z" fill="#e8f3f1" />
    <path d="M400 420l-26 220h50l20-200zM670 420l26 220h-50l-20-200z" fill="#e8f3f1" /><rect x="510" y="280" width="50" height="60" fill="#8a5230" />
    <ellipse cx="535" cy="236" rx="60" ry="72" fill="#a96b42" /><path d="M468 246q-20-110 68-112 86 2 66 112-8-50-34-62-50 26-82 6-14 16-18 56z" fill="#1e1512" /><circle cx="600" cy="170" r="30" fill="#1e1512" /><circle cx="512" cy="240" r="5" fill="#1e1512" /><circle cx="558" cy="240" r="5" fill="#1e1512" /><path d="M514 272q20 16 42 0" stroke="#5e2f1c" strokeWidth="5" fill="none" />
    <path d="M480 330q-10 90 30 110M590 330q12 70-10 100" stroke="#0b4a48" strokeWidth="9" fill="none" /><circle cx="510" cy="448" r="16" fill="#0b4a48" /><circle cx="510" cy="448" r="8" fill="#9fdcd5" /><rect x="596" y="470" width="54" height="16" fill="#0c8f86" />
    {/* patient */}
    <path d="M770 640V500q0-60 60-64h50q62 4 62 64v140z" fill="#f2b632" /><rect x="834" y="400" width="40" height="46" fill="#b97a4c" /><circle cx="854" cy="366" r="50" fill="#c78a5c" /><path d="M802 372q-8-68 54-66 60 0 50 66-14-34-50-38-34 4-54 38z" fill="#4b4b4f" /><circle cx="836" cy="370" r="4" fill="#1e1512" /><circle cx="868" cy="370" r="4" fill="#1e1512" /><path d="M840 394q14 10 26 0" stroke="#5e2f1c" strokeWidth="4" fill="none" />
    <path d="M770 520q-60 20-90-10" stroke="#c78a5c" strokeWidth="24" fill="none" strokeLinecap="round" /><rect x="640" y="476" width="70" height="52" rx="8" fill="#0b4a48" /><path d="M652 502h10l6-14 8 24 6-10h14" stroke="#9fdcd5" strokeWidth="4" fill="none" />
    <path d="M150 620q-60-90 0-200 60 110 0 200zM150 620q-90-20-100-110 90 30 100 110zM150 620q90-20 100-110-90 30-100 110z" fill="#1f9d63" /><path d="M110 600h80l-12 60h-56z" fill="#fff" />
  </Art>
)

export const HomesArt = () => (
  <Art>
    <defs><Grad id="r1" a="#f3b7a4" b="#ffe9dd" /></defs>
    <rect width="1200" height="700" fill="url(#r1)" /><circle cx="250" cy="180" r="80" fill="#fff6ef" />
    <path d="M0 520V360h120v-60h110v90h130V270h100v120h150V320h110v80h180V290h120v110h180v120z" fill="#e79a83" />
    <rect x="640" y="150" width="330" height="430" fill="#c64f36" /><rect x="890" y="150" width="80" height="430" fill="#9f3522" /><rect x="626" y="138" width="358" height="16" fill="#4a130c" />
    {grid(3, 5, (i, j) => <g key={i + '-' + j}><rect x={664 + i * 76} y={176 + j * 78} width="52" height="50" fill={(i + j) % 3 ? '#ffe9b0' : '#7cc4de'} /><rect x={658 + i * 76} y={214 + j * 78} width="64" height="20" fill="#ffe2d6" /><path d={`M${664 + i * 76} ${216 + j * 78}v16M${680 + i * 76} ${216 + j * 78}v16M${696 + i * 76} ${216 + j * 78}v16M${712 + i * 76} ${216 + j * 78}v16`} stroke="#c64f36" strokeWidth="3" /></g>)}
    <path d="M905 176h48v50h-48zM905 254h48v50h-48zM905 332h48v50h-48zM905 410h48v50h-48z" fill="#5b93a8" />
    <rect x="180" y="370" width="380" height="210" fill="#fff" /><path d="M430 370h130v210H430z" fill="#f0dcd2" /><path d="M150 376 310 250h210l70 126z" fill="#7a2416" /><path d="M150 376 310 250l100 126z" fill="#4a130c" /><rect x="440" y="230" width="34" height="60" fill="#4a130c" />
    <rect x="212" y="420" width="90" height="74" fill="#7cc4de" /><path d="M257 420v74M212 457h90" stroke="#4a130c" strokeWidth="6" /><rect x="342" y="440" width="66" height="140" fill="#c64f36" /><circle cx="396" cy="512" r="5" fill="#ffe9b0" /><rect x="452" y="420" width="84" height="74" fill="#ffe9b0" /><path d="M494 420v74" stroke="#4a130c" strokeWidth="6" />
    <rect y="580" width="1200" height="120" fill="#4a130c" /><path d="M0 580h1200v26H0z" fill="#6f9a4c" /><path d="M342 580h66l40 120H300z" fill="#f3b7a4" />
    {[[90, 90], [600, 70], [1040, 110], [1130, 80]].map(([x, r]) => <g key={x}><rect x={x - 6} y="490" width="12" height="100" fill="#4a130c" /><circle cx={x} cy={500 - r / 2} r={r * 0.8} fill="#5d8a40" /><path d={`M${x} ${500 - r / 2 - r * 0.8}a${r * 0.8} ${r * 0.8} 0 0 1 0 ${r * 1.6}z`} fill="#0002" /></g>)}
  </Art>
)

/* Garments, drawn on a 200 x 220 tile */
export const Garment = ({ kind, c, d }) => {
  const g = {
    tee: <><path d="M66 30q34 26 68 0l44 26-20 40-20-10v104H62V86L42 96 22 56z" fill={c} /><path d="M66 30q34 26 68 0l-8-4q-26 16-52 0z" fill={d} /><path d="M80 110h40v12H80z" fill={d} /></>,
    kurta: <><path d="M70 26h60l40 70-20 12-16-24 14 116H52L66 84l-16 24-20-12z" fill={c} /><path d="M92 26h16v70H92z" fill={d} /><path d="M52 200l2-14h92l2 14z" fill={d} /></>,
    jacket: <><path d="M64 28h72l42 34-14 84-24-4v48H60v-48l-24 4-14-84z" fill={c} /><path d="M97 40h6v150h-6z" fill={d} /><path d="M64 28l34 40 2-20 2 20 34-40-16-6H80z" fill={d} /><path d="M70 130h20v24H70zM110 130h20v24h-20z" fill={d} /></>,
    dress: <><path d="M74 20h12q14 20 28 0h12l4 60 38 116H32L70 80z" fill={c} /><path d="M70 80h60l3 12H67z" fill={d} />{[[70, 130], [104, 120], [130, 150], [88, 168], [56, 174], [118, 180], [146, 180]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="7" fill={d} />)}</>,
    jeans: <><path d="M62 24h76l14 176h-40l-12-112-12 112H48z" fill={c} /><path d="M62 24h76l1 12H61z" fill={d} /><path d="M66 42q4 20 22 20M134 42q-4 20-22 20M100 36v40" stroke={d} strokeWidth="4" fill="none" /></>,
    bag: <><path d="M66 82q0-56 34-56t34 56" stroke={d} strokeWidth="10" fill="none" /><path d="M36 80h128l12 116H24z" fill={c} /><path d="M80 118h40v28H80z" fill={d} /></>,
    shoe: <><path d="M24 116q30 10 46-26l18-6 40 42q46 4 52 30v14H24z" fill={c} /><path d="M20 164h162v16H28q-8 0-8-16z" fill={d} /><path d="M86 98l16-10M98 110l16-10M110 122l16-10" stroke={d} strokeWidth="6" /></>,
    cap: <><path d="M36 130a64 64 0 0 1 128 0z" fill={c} /><path d="M130 122q50 0 58 24-50-10-150-12v-12z" fill={d} /><path d="M100 66v64" stroke={d} strokeWidth="4" /><circle cx="100" cy="66" r="7" fill={d} /></>,
  }
  return <svg viewBox="0 0 200 220" aria-hidden="true">{g[kind]}</svg>
}
export const StoreArt = () => (
  <Art>
    <rect width="1200" height="700" fill="#ff8fc4" /><circle cx="860" cy="360" r="330" fill="#fff200" /><path d="M0 700 420 0h240L240 700z" fill="#ff4fa0" />
    <path d="M60 116h1080" stroke="#111" strokeWidth="14" strokeLinecap="round" /><path d="M110 116v584M1090 116v584" stroke="#111" strokeWidth="14" />
    {[['jacket', '#3a49e8', '#111', 150], ['dress', '#fff', '#e3150f', 385], ['kurta', '#0fae7a', '#fff200', 620], ['tee', '#111', '#ff8fc4', 855]].map(([k, c, d, x]) => (
      <g key={k}><path d={`M${x + 125} 116v30l-60 34h120l-60-34`} stroke="#111" strokeWidth="6" fill="none" />
        <svg x={x - 25} y="150" width="300" height="420" viewBox="0 0 200 220"><Garment kind={k} c={c} d={d} /></svg></g>
    ))}
    <rect y="650" width="1200" height="50" fill="#111" /><svg x="180" y="520" width="170" height="180" viewBox="0 0 200 220"><Garment kind="shoe" c="#fff" d="#3a49e8" /></svg><svg x="800" y="510" width="170" height="180" viewBox="0 0 200 220"><Garment kind="bag" c="#e3150f" d="#111" /></svg>
  </Art>
)
