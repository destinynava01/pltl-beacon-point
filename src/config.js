// Change these to rebrand the game.
export const SITE_NAME = 'Beacon Point'
export const SITE_TAGLINE = 'Read the circle. Swing the beam. Bring every ship home.'
export const HUB_URL = 'https://pltl-game-hub.vercel.app'

export const MIN_TEAMS = 1
export const MAX_TEAMS = 8
// Team colors (the same order the server uses)
export const TEAM_COLORS = ['#22d3ee', '#f472b6', '#a3e635', '#fbbf24', '#a78bfa', '#fb923c', '#34d399', '#60a5fa']
export const DURATIONS = [null, 20, 30, 45] // minutes (null: no clock)

// The rounds, in play order (the same ids the server uses)
export const ROUNDS = [
  { id: 'convert', title: 'Set the beam', emoji: '🧭', what: 'Degrees to radians and back, and angles past a full turn or negative', steps: 3 },
  { id: 'locate', title: 'Find the ship', emoji: '🔭', what: 'The quadrant, the reference angle, and a coterminal angle', steps: 3 },
  { id: 'values', title: 'Read the light', emoji: '💡', what: 'Exact sin, cos and tan of the special angles', steps: 3 },
  { id: 'signs', title: 'Signal flags', emoji: '🚩', what: 'The quadrant from two signs, sec, csc and cot, and a value from a right triangle', steps: 3 },
  { id: 'arc', title: 'Range of the beam', emoji: '🌊', what: 'Arc length, sector area, and linear speed', steps: 3 },
]
export const roundOf = (id) => ROUNDS.find((r) => r.id === id)

// mm:ss left on the clock
export function clockText(ms) {
  const s = Math.max(0, Math.ceil(ms / 1000))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

// Answers as one line of text (the peek's list of tries). cur is the step the phones see.
export function describeAnswer(cur, a = {}) {
  if (!cur) return ''
  if (cur.kind === 'expr') return String(a.expr ?? '')
  if (cur.kind === 'number') return String(a.number ?? '')
  return (cur.fields ?? []).map((f) => `${cur.fields.length > 1 ? `${f.label}: ` : ''}${f.choices.find((c) => c.id === a.picks?.[f.key])?.text ?? '?'}`).join(' · ')
}

// Ships in the harbor: one per step answered right (not the ones whose answer was shown)
export const dockedOf = (c) => (c?.solved ?? []).filter((s) => !s.revealed).length

// Leader scenarios (the /scenarios and /review pages): this game's id, and the pages' background
export const SCENARIO_GAME = 'beacon'
export const PAGE_BG = 'lab-bg'
