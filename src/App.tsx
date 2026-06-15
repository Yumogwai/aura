import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { generateAura, type Aura } from './lib/aura'
import { AuraCard } from './components/AuraCard'
import { downloadCard, shareCard } from './lib/exportCard'

type Phase = 'idle' | 'reading' | 'revealed'

const DEFAULT_GLOW = '160,120,255'
const btn =
  'inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/20 disabled:opacity-50'

function App() {
  const [phase, setPhase] = useState<Phase>('idle')
  const [text, setText] = useState('')
  const [aura, setAura] = useState<Aura | null>(null)
  const [busy, setBusy] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  const glow = aura?.palette.glow ?? DEFAULT_GLOW

  async function reveal() {
    const sentence = text.trim()
    if (!sentence || phase === 'reading') return
    setPhase('reading')
    const result = generateAura(sentence)
    // A short, intentional beat so the reveal feels earned (the engine is instant).
    await new Promise((r) => setTimeout(r, 900))
    setAura(result)
    setPhase('revealed')
  }

  function reset() {
    setPhase('idle')
    setAura(null)
    setText('')
  }

  async function onDownload() {
    if (!cardRef.current) return
    setBusy(true)
    try {
      await downloadCard(cardRef.current)
    } finally {
      setBusy(false)
    }
  }

  async function onShare() {
    if (!cardRef.current) return
    setBusy(true)
    try {
      await shareCard(cardRef.current)
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="relative min-h-dvh bg-slate-950">
      {/* Glow layer — clipped to the viewport, reflects the current aura's colour. */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-40 left-1/2 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full blur-[130px] transition-all duration-1000"
          style={{ background: `radial-gradient(circle, rgba(${glow},0.45), transparent 60%)` }}
        />
        <div
          className="absolute -right-10 -bottom-48 h-[34rem] w-[34rem] rounded-full blur-[130px] transition-all duration-1000"
          style={{ background: `radial-gradient(circle, rgba(${glow},0.3), transparent 60%)` }}
        />
      </div>

      {/* Content layer — grows with content and scrolls rather than clipping. */}
      <div className="relative z-10 flex min-h-dvh flex-col items-center justify-center px-6 py-8">
        <div className="flex w-full max-w-md flex-col items-center">
          {phase !== 'revealed' && (
            <span className="text-sm font-medium tracking-[0.35em] text-white/70">aura</span>
          )}

          <AnimatePresence mode="wait">
            {phase !== 'revealed' ? (
              <motion.div
                key="input"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12, filter: 'blur(6px)' }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="mt-10 flex w-full flex-col items-center"
              >
                <h1 className="text-center font-display text-4xl leading-tight sm:text-5xl">
                  How did your day go?
                </h1>
                <p className="mt-3 text-center text-white/60">
                  One sentence. We&rsquo;ll read your aura.
                </p>

                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault()
                      void reveal()
                    }
                  }}
                  rows={2}
                  maxLength={180}
                  placeholder="Today I…"
                  className="mt-8 w-full resize-none rounded-2xl border border-white/15 bg-white/5 px-5 py-4 text-center text-lg text-white placeholder-white/30 outline-none transition focus:border-white/30 focus:bg-white/10"
                />

                <button
                  onClick={() => void reveal()}
                  disabled={!text.trim() || phase === 'reading'}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 font-medium text-slate-900 transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {phase === 'reading' ? 'Reading your aura…' : 'Reveal my aura'}
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.92, y: 16, filter: 'blur(10px)' }}
                animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="flex w-full flex-col items-center"
              >
                {aura && <AuraCard aura={aura} sentence={text.trim()} cardRef={cardRef} />}

                <div className="mt-7 flex items-center gap-3">
                  <button onClick={() => void onDownload()} disabled={busy} className={btn}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 3v12m0 0 4-4m-4 4-4-4M5 21h14" />
                    </svg>
                    Save card
                  </button>
                  <button onClick={() => void onShare()} disabled={busy} className={btn}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="18" cy="5" r="3" />
                      <circle cx="6" cy="12" r="3" />
                      <circle cx="18" cy="19" r="3" />
                      <path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" />
                    </svg>
                    Share
                  </button>
                </div>

                <button onClick={reset} className="mt-5 text-sm text-white/50 transition hover:text-white/80">
                  Try another day
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </main>
  )
}

export default App
