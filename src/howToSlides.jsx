/* eslint-disable react-refresh/only-export-components -- static slide content with small local helpers */
// The "How to play" slides for Beacon Point (shown before the game starts). The art uses the same pieces as the real
// game (the lighthouse, the typed-math preview).
import Lighthouse from './Lighthouse'
import MathText from './MathText'

function Panel({ children, className = '' }) {
  return <div className={`paper w-full max-w-sm rounded-xl p-4 text-left text-sm text-ink ${className}`}>{children}</div>
}

export const SLIDES = [
  {
    title: 'Keep the light',
    text: 'Every team keeps a lighthouse on a rocky point. Ships are out in the dark, and the only way to bring them home is to read the unit circle right. Every right answer guides a ship into your harbor, and the beam swings to the angle you just worked out.',
    art: <Panel className="!max-w-md !p-2"><Lighthouse beam={135} docked={6} total={15} light="Gull Rock Light" color="#22d3ee" /></Panel>,
  },
  {
    title: 'Exact answers',
    text: 'Type answers the way you\'d write them on paper: 5π/6, -√3/2, 2√3/3. Type pi or π, and sqrt(3) or √3. The preview shows what the game reads. Rounded decimals don\'t count for exact values, and if a value isn\'t defined, type undefined. Arc lengths and speeds can be decimals.',
    art: (
      <Panel>
        <p className="font-display text-lg font-bold text-accent">Read the light</p>
        <p className="mt-1"><MathText text="The beam is at $\frac{5\pi}{6}$. What is $\sin$ of that angle?" /></p>
        <div className="mt-3 rounded-lg border border-line bg-panel px-3 py-2 font-mono text-base font-bold">1/2</div>
        <div className="mt-2 rounded-lg border border-dashed border-line px-3 py-2 text-center text-lg"><MathText text="$\frac{1}{2}$" /></div>
      </Panel>
    ),
  },
  {
    title: 'One lead keeper at a time',
    text: 'Everyone\'s phone shows the question, so everyone can work it out (paper and a unit circle sketch help). But one student is the lead keeper and sends the team\'s answer. The role moves to the next teammate after every step. Every team gets its own angles, so no copying.',
    art: <Panel className="!max-w-md !p-2"><Lighthouse beam={300} docked={11} total={15} light="Storm Point" color="#f472b6" /></Panel>,
  },
  {
    title: 'The rounds',
    text: 'Set the beam (degrees and radians), Find the ship (quadrants, reference and coterminal angles), Read the light (exact sin, cos and tan), Signal flags (signs, sec, csc and cot, and right triangles), and Range of the beam (arc length, sector area and speed).',
    art: (
      <Panel>
        <ol className="space-y-1 text-base">
          <li>🧭 <b>Set the beam</b></li><li>🔭 <b>Find the ship</b></li><li>💡 <b>Read the light</b></li><li>🚩 <b>Signal flags</b></li><li>🌊 <b>Range of the beam</b></li>
        </ol>
      </Panel>
    ),
  },
  {
    title: 'Points',
    text: 'Each step is worth 50 points; every wrong try costs a quarter. Stuck after three tries? You can see the answer and move on, for 0 points (and that ship stays at sea). Every answer goes into your team\'s notes with the reason, so your phone ends up as a study sheet. Finish first for a bonus!',
    art: (
      <Panel>
        <p className="flex justify-between font-display text-lg font-bold"><span>🥇 Team 3</span><span className="text-spike">640</span></p>
        <p className="mt-1 flex justify-between font-display text-lg font-bold"><span>🥈 Team 1</span><span className="text-spike">585</span></p>
        <p className="mt-4 text-center"><span className="stamp text-xl">Harbor full</span></p>
      </Panel>
    ),
  },
]

// The guide's own look: slate panels at night
export const SKIN = {
  backdrop: 'bg-[#03060f]/85',
  panel: 'rounded-xl border border-line bg-card text-ink shadow-2xl',
  glow: false,
  label: 'font-display text-sm font-bold tracking-[0.15em]',
  skip: 'rounded-lg border border-line bg-panel px-3 py-1 text-sm font-bold text-muted hover:bg-hover',
  art: 'lab-bg rounded-xl',
  step: 'text-sm font-bold uppercase tracking-widest text-muted',
  title: 'font-display text-3xl font-bold leading-tight text-accent sm:text-4xl',
  text: 'text-lg leading-relaxed text-ink',
  footer: 'border-t border-line bg-panel',
  check: 'text-sm text-muted',
  back: 'rounded-lg border border-line bg-card px-4 py-2 font-display text-ink hover:bg-hover',
  next: 'rounded-lg bg-[#fbbf24] px-5 py-2 font-display text-lg font-bold text-[#1a1204] hover:brightness-110',
  dotOff: '#33456f',
  launcher: 'rounded-lg border border-line bg-card px-4 py-2 font-display text-sm font-bold text-accent shadow-lg hover:bg-hover',
}
