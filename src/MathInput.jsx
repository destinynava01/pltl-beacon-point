import katex from 'katex'
import 'katex/dist/katex.min.css'
import { parse, toLatex } from './mathExpr'

// Where an exact value is typed, with a live preview of what the game reads ("-sqrt(3)/2" shows as −√3⁄2), so a
// missing parenthesis is caught before the lead sends it. The server checks it with the same parser (mathExpr.js).
export default function MathInput({ value, onChange, className = '' }) {
  let preview = null
  let problem = ''
  const undef = /^\s*(undefined|undef|und|dne)\s*$/i.test(value)
  if (undef) preview = katex.renderToString('\\text{undefined}', { throwOnError: false, output: 'html', displayMode: true })
  else if (value.trim()) {
    try {
      preview = katex.renderToString(toLatex(parse(value)), { throwOnError: false, output: 'html', strict: 'ignore', displayMode: true })
    } catch (e) {
      problem = e.message
    }
  }
  return (
    <div className={className}>
      <input className="w-full min-w-0 rounded-lg border border-line bg-panel px-3 py-2 font-mono text-lg font-bold text-ink outline-none focus:border-accent"
        value={value} onChange={(e) => onChange(e.target.value)} placeholder="-sqrt(3)/2" inputMode="text" autoComplete="off" autoCapitalize="off" spellCheck={false} aria-label="Your exact answer" />
      <div className="mt-2 min-h-12 rounded-lg border border-dashed border-line bg-card px-3 py-1 text-center">
        {preview && <div className="overflow-x-auto text-ink" dangerouslySetInnerHTML={{ __html: preview }} />}
        {!value.trim() && <p className="py-2 text-xs text-muted">What you type shows here, written out.</p>}
        {problem && <p className="py-2 text-sm font-bold text-warn">{problem}</p>}
      </div>
      <p className="mt-1 text-xs text-muted">Type like <code>5pi/6</code>, <code>-sqrt(3)/2</code>, <code>2sqrt(3)/3</code>, <code>1/2</code>, or <code>undefined</code>. π and √ work too. Exact values only: no rounded decimals.</p>
    </div>
  )
}
