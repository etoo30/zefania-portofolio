// Simbol peralatan digambar sendiri, mengikuti kebiasaan gambar PFD.
const Port = ({ io, x, y }) => <i data-port={io} style={{ left: `${x}%`, top: `${y}%` }} />

function Frame({ w, h, i, o, label, className = '', children }) {
  return (
    <div className={`eq ${className}`} data-unit data-on style={{ maxWidth: w }}>
      <Port io="in" x={(i[0] / w) * 100} y={(i[1] / h) * 100} />
      <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label}>{children}</svg>
      <Port io="out" x={(o[0] / w) * 100} y={(o[1] / h) * 100} />
    </div>
  )
}
const Flange = ({ x, y }) => <rect className="solid" x={x - 20} y={y} width="40" height="9" rx="2" />

export function Tank({ gpa, scale }) {
  const H = 236, f = gpa / scale
  return (
    <Frame w={380} h={400} i={[170, 20]} o={[170, 396]} className="tank" label={`Storage tank filled to ${gpa} out of ${scale}`}>
      <Flange x={170} y={18} /><rect className="shell" x="156" y="27" width="28" height="36" />
      <path className="shell" d="M40 104 170 58l130 46z" />
      <rect className="shell" x="40" y="104" width="260" height={H} />
      <rect className="liquid" x="42" y={104 + H * (1 - f)} width="256" height={H * f} style={{ transformOrigin: `0 ${104 + H}px` }} />
      <rect className="line" x="40" y="104" width="260" height={H} />
      <text className="big" x="170" y="246" textAnchor="middle">{gpa}</text>
      <text x="170" y="278" textAnchor="middle">GPA out of 4.00</text>
      {[0, 1, 2, 3, 4].map(n => <g key={n}><path className="thin" d={`M300 ${340 - (n / 4) * H}h14`} /><text className="small" x="322" y={345 - (n / 4) * H}>{n}</text></g>)}
      <path className="shell" d="M30 340h280v10H30z" />
      <rect className="shell" x="156" y="350" width="28" height="34" /><Flange x={170} y={382} />
    </Frame>
  )
}

export function Exchanger() {
  return (
    <Frame w={560} h={330} i={[150, 16]} o={[410, 326]} className="exchanger" label="Shell and tube heat exchanger">
      <Flange x={150} y={14} /><rect className="shell" x="136" y="23" width="28" height="62" />
      <path className="shell" d="M100 85H66a60 70 0 0 0 0 140h34z" /><path className="shell" d="M460 85h34a60 70 0 0 1 0 140h-34z" />
      <rect className="shell" x="100" y="85" width="360" height="140" />
      <g className="tubes">{[105, 130, 155, 180, 205].map(y => <path key={y} d={`M72 ${y}H488`} />)}</g>
      <g className="thin">{[160, 220, 280, 340, 400].map((x, i) => <path key={x} d={i % 2 ? `M${x} 85v92` : `M${x} 133v92`} />)}</g>
      <rect className="solid" x="94" y="72" width="12" height="166" rx="2" /><rect className="solid" x="454" y="72" width="12" height="166" rx="2" />
      <path className="shell" d="M180 225h50l10 52h-70zM300 225h50l10 52h-70z" />
      <rect className="shell" x="396" y="225" width="28" height="88" /><Flange x={410} y={311} />
    </Frame>
  )
}

export function Reactor() {
  return (
    <Frame w={480} h={540} i={[170, 60]} o={[250, 536]} className="reactor" label="Stirred reactor: benzyl cyanide, sulfuric acid and water in, phenylacetic acid out">
      <path className="shell" d="M112 190v210a138 80 0 0 0 276 0V190z" />
      <path className="shell" d="M130 160a120 70 0 0 1 240 0v226a120 70 0 0 1-240 0z" />
      <path className="liquid" d="M132 226h236v160a118 69 0 0 1-236 0z" style={{ transformOrigin: '0 455px' }} />
      <path className="line" d="M130 160a120 70 0 0 1 240 0v226a120 70 0 0 1-240 0z" />
      <rect className="shell" x="228" y="10" width="44" height="58" rx="4" /><path className="thin" d="M228 24h44M228 36h44M228 48h44" />
      <path className="line" d="M250 68v300" />
      <g className="blades"><path className="solid" d="M180 300h140v14H180zM180 362h140v14H180z" /></g>
      <Flange x={170} y={58} /><rect className="shell" x="156" y="67" width="28" height="44" />
      <Flange x={330} y={58} /><rect className="shell" x="316" y="67" width="28" height="44" />
      <path className="line" d="M330 56V24h44" /><text x="384" y="30">H₂SO₄, water</text>
      <text x="138" y="50" textAnchor="end">Benzyl</text><text x="138" y="72" textAnchor="end">cyanide</text>
      <rect className="shell" x="236" y="455" width="28" height="66" /><Flange x={250} y={520} />
      <text x="290" y="526">Phenylacetic acid</text>
    </Frame>
  )
}

export function Mixer({ flours }) {
  const c = ['#f3ead2', '#ffc400', '#b98a5a']
  return (
    <Frame w={460} h={470} i={[230, 70]} o={[230, 466]} className="mixer" label="Three flour hoppers feeding one mixer">
      {flours.map((f, i) => {
        const x = 80 + i * 150
        return <g key={f}>
          <path d={`M${x - 58} 56h116l-38 92v34h-40v-34z`} fill={c[i]} className="line hop" />
          <text x={x} y="86" textAnchor="middle">{f}</text>
          <path className="grain" d={`M${x} 190v64`} style={{ stroke: c[i], animationDelay: `${i * -0.3}s` }} />
        </g>
      })}
      <path className="shell" d="M30 250h400v60a200 90 0 0 1-400 0z" />
      <path className="liquid" d="M32 296h396v14a198 88 0 0 1-396 0z" style={{ transformOrigin: '0 398px' }} />
      <path className="line" d="M30 250h400v60a200 90 0 0 1-400 0z" />
      <path className="line" d="M10 310h440" />
      <path className="ribbon" d="M50 310q25-62 50 0t50 0 50 0 50 0 50 0 50 0 50 0" />
      <rect className="shell" x="216" y="398" width="28" height="54" /><Flange x={230} y={452} />
    </Frame>
  )
}

export function Column() {
  return (
    <Frame w={260} h={640} i={[120, 10]} o={[120, 636]} className="column" label="Distillation column with two side draws">
      <Flange x={120} y={8} /><rect className="shell" x="106" y="17" width="28" height="40" />
      <path className="shell" d="M50 110a70 56 0 0 1 140 0v420a70 56 0 0 1-140 0z" />
      <path className="liquid" d="M52 470h136v60a68 54 0 0 1-136 0z" style={{ transformOrigin: '0 584px' }} />
      <path className="line" d="M50 110a70 56 0 0 1 140 0v420a70 56 0 0 1-140 0z" />
      {[140, 180, 220, 260, 300, 340, 380, 420].map((y, i) => <g key={y}>
        <path className="tray" d={i % 2 ? `M50 ${y}h108` : `M82 ${y}h108`} />
        <path className="thin" d={i % 2 ? `M158 ${y - 8}v30` : `M82 ${y - 8}v30`} /></g>)}
      <path className="shell" d="M190 168h52v24h-52zM190 408h52v24h-52z" />
      <rect className="solid" x="240" y="160" width="9" height="40" rx="2" /><rect className="solid" x="240" y="400" width="9" height="40" rx="2" />
      <rect className="shell" x="106" y="586" width="28" height="36" /><Flange x={120} y={622} />
    </Frame>
  )
}

export const Valve = () => (
  <svg className="valve" data-on viewBox="0 0 72 56" aria-hidden="true">
    <path d="M44 28H14M14 14v28" className="line" />
    <path d="M28 4h32L28 52h32z" className="body" />
  </svg>
)
