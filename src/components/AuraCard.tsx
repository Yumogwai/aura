import type { Ref } from 'react'
import type { Aura } from '../lib/aura'

type Props = {
  aura: Aura
  sentence: string
  cardRef?: Ref<HTMLDivElement>
}

const dateLabel = new Date().toLocaleDateString(undefined, {
  month: 'short',
  day: 'numeric',
})

// The shareable artifact. Its look comes entirely from layered CSS gradients
// (no blur filters), so html-to-image exports it 1:1 — what you see is what you share.
export function AuraCard({ aura, sentence, cardRef }: Props) {
  const { from, via, to } = aura.palette
  const background = `radial-gradient(130% 120% at 78% 6%, ${from} 0%, transparent 44%), radial-gradient(125% 130% at 10% 102%, ${via} 0%, transparent 48%), linear-gradient(155deg, ${via} 0%, ${to} 74%)`

  return (
    <div
      ref={cardRef}
      style={{ background, backgroundColor: to }}
      className="relative flex aspect-[4/5] w-full max-w-[380px] flex-col overflow-hidden rounded-[28px] p-7 text-white"
    >
      <div className="flex items-center justify-between">
        <span className="text-[13px] font-medium tracking-[0.3em] text-white/80">aura</span>
        <span className="text-xs text-white/65">{dateLabel}</span>
      </div>

      <div className="mt-auto">
        <p className="mb-4 max-w-[34ch] text-[13px] leading-snug text-white/70 italic">
          &ldquo;{sentence}&rdquo;
        </p>

        <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md">
          <div className="text-[11px] tracking-[0.22em] text-white/60">your mood</div>
          <div className="mt-1 font-display text-5xl leading-none sm:text-6xl">{aura.mood}</div>
          <p className="mt-3 text-sm leading-relaxed text-white/85">{aura.blurb}</p>
        </div>
      </div>
    </div>
  )
}
