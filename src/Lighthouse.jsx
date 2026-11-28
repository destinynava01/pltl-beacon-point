// A team's lighthouse at night: the tower on its rocky point, the amber beam swung to the last angle the team worked
// out (measured counterclockwise from due east, like the unit circle around the lamp), and the harbor, where every right
// answer docks a ship. Pure SVG.
const STARS = [[18, 14], [52, 30], [120, 12], [150, 38], [196, 18], [232, 34], [268, 10], [286, 46], [140, 60], [24, 64], [210, 66], [176, 8]]

export default function Lighthouse({ beam = null, docked = 0, total = 15, finished = false, light = '', color = '#fbbf24', compact = false, label = true, className = '' }) {
  const lamp = [78, 56]
  const angle = beam ?? 30
  const ships = Math.min(docked, 16)
  const left = Math.max(0, total - docked)
  const rad = (angle * Math.PI) / 180
  const tip = [lamp[0] + 40 * Math.cos(rad), lamp[1] - 40 * Math.sin(rad)]
  return (
    <div className={`relative ${className}`}>
      <svg viewBox={compact ? '0 16 300 184' : '0 0 300 200'} className="block h-auto w-full" role="img"
        aria-label={`${light}: ${docked} of ${total} ships in the harbor${beam !== null ? `; the beam points at ${beam} degrees` : ''}`}>
        <defs>
          <linearGradient id="bp-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#070b1f" /><stop offset="1" stopColor="#1b2a4e" /></linearGradient>
          <linearGradient id="bp-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#123456" /><stop offset="1" stopColor="#08182b" /></linearGradient>
          <linearGradient id="bp-beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fde68a" stopOpacity="0.75" /><stop offset="1" stopColor="#fbbf24" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width="300" height="200" fill="url(#bp-sky)" />
        {STARS.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 3 ? 0.8 : 1.2} fill="#e2e8f0" opacity={0.7} />)}
        <circle cx="262" cy="30" r="9" fill="#f1f5f9" opacity="0.85" /><circle cx="266" cy="27" r="8" fill="#0b1226" />
        {/* Sea */}
        <rect y="128" width="300" height="72" fill="url(#bp-sea)" />
        {[140, 152, 166, 182].map((y, i) => <path key={y} d={`M${i * 9} ${y} q10 -3 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0`} fill="none" stroke="#38bdf8" strokeOpacity="0.18" strokeWidth="1" />)}
        {/* The rocky point */}
        <path d="M0 200 L0 124 L22 116 L44 120 L60 110 L98 112 L118 124 L132 140 L120 160 L100 176 L70 190 L40 200 Z" fill="#1f2937" />
        <path d="M14 130 L34 124 L50 132 M84 120 L104 128 M60 150 L84 146" stroke="#374151" strokeWidth="2" fill="none" />
        {/* The beam (behind the lamp room) */}
        <g style={{ transform: `rotate(${-angle}deg)`, transformOrigin: `${lamp[0]}px ${lamp[1]}px`, transition: 'transform 1.4s ease-in-out' }} opacity={beam === null ? 0.35 : 1}>
          <path d={`M${lamp[0]} ${lamp[1]} L${lamp[0] + 300} ${lamp[1] - 34} L${lamp[0] + 300} ${lamp[1] + 34} Z`} fill="url(#bp-beam)" />
        </g>
        {/* The unit circle around the lamp, with the angle */}
        <circle cx={lamp[0]} cy={lamp[1]} r="40" fill="none" stroke="#fde68a" strokeOpacity="0.35" strokeDasharray="3 3" />
        <line x1={lamp[0] - 46} y1={lamp[1]} x2={lamp[0] + 46} y2={lamp[1]} stroke="#fde68a" strokeOpacity="0.25" />
        <line x1={lamp[0]} y1={lamp[1] - 46} x2={lamp[0]} y2={lamp[1] + 46} stroke="#fde68a" strokeOpacity="0.25" />
        {beam !== null && <circle cx={tip[0]} cy={tip[1]} r="2.6" fill="#fde047" style={{ transition: 'cx 1.4s, cy 1.4s' }} />}
        {/* The tower */}
        <path d="M68 118 L71 64 L85 64 L88 118 Z" fill="#f8fafc" />
        <path d="M70 100 L86 100 L86.8 110 L69.2 110 Z M70.8 82 L85.2 82 L85.8 92 L70.2 92 Z" fill={color} />
        <rect x="66" y="116" width="24" height="6" fill="#cbd5e1" />
        <rect x="69" y="49" width="18" height="15" fill="#0f172a" stroke="#cbd5e1" strokeWidth="1.2" />
        <circle cx={lamp[0]} cy={lamp[1]} r="4.5" fill="#fde047" />
        <path d="M66 49 L78 40 L90 49 Z" fill="#334155" />
        <rect x="75" y="108" width="6" height="10" fill="#334155" />
        {/* The harbor: a pier, and a ship for every right answer */}
        <rect x="150" y="170" width="150" height="5" fill="#78350f" />
        {Array.from({ length: 10 }, (_, i) => <rect key={i} x={153 + i * 15} y="170" width="2" height="16" fill="#451a03" />)}
        {Array.from({ length: ships }, (_, i) => {
          const row = Math.floor(i / 8), x = 156 + (i % 8) * 18, y = row ? 192 : 164
          return (
            <g key={i} transform={`translate(${x} ${y})`}>
              <path d="M0 0 L14 0 L11 5 L3 5 Z" fill="#e2e8f0" />
              <line x1="7" y1="0" x2="7" y2="-9" stroke="#e2e8f0" strokeWidth="0.8" />
              <path d="M7.6 -9 L12 -2 L7.6 -2 Z" fill={i % 2 ? '#fbbf24' : '#f8fafc'} />
              <circle cx="3" cy="-1.5" r="0.9" fill="#fde047" />
            </g>
          )
        })}
        {/* The next ship, out at sea, waiting to be guided in */}
        {!finished && left > 0 && (
          <g transform="translate(214 136)">
            <path d="M0 0 L18 0 L14 6 L4 6 Z" fill="#94a3b8" />
            <line x1="9" y1="0" x2="9" y2="-12" stroke="#94a3b8" strokeWidth="1" />
            <path d="M9.8 -12 L16 -2 L9.8 -2 Z" fill="#cbd5e1" />
            <circle cx="16" cy="-1" r="1.3" fill="#ef4444"><animate attributeName="opacity" values="1;0.2;1" dur="1.6s" repeatCount="indefinite" /></circle>
          </g>
        )}
        {finished && <text x="225" y="150" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fde68a">Harbor full ⚓</text>}
        {beam !== null && <text x={lamp[0] + 48} y={lamp[1] + 14} fontSize="9" fontWeight="700" fill="#fde68a">{beam}°</text>}
      </svg>
      {label && (
        <div className="pointer-events-none absolute left-2 top-2 flex flex-wrap gap-1 text-xs font-bold">
          <span className="rounded-md bg-[#0b1226]/85 px-2 py-0.5 text-[#fde68a]">⚓ {docked} in{left ? ` · ${left} at sea` : ''}</span>
        </div>
      )}
    </div>
  )
}
