// The aura engine. Hybrid by design: today this is fast, deterministic local
// logic; later, generateAura() can be swapped to call Claude via a serverless
// function WITHOUT touching the UI. Same sentence -> same aura, so a shared card
// always matches what the author saw.

export type AuraPalette = {
  from: string
  via: string
  to: string
  glow: string // "r,g,b" — used for the page-level glow behind the card
}

export type Aura = {
  mood: string
  blurb: string
  palette: AuraPalette
}

type Family = {
  moods: string[]
  palettes: AuraPalette[]
  blurbs: string[]
}

const FAMILIES = {
  radiant: {
    moods: ['Luminous', 'Radiant', 'Golden', 'Buoyant', 'Aglow'],
    palettes: [
      { from: '#ffb14e', via: '#ff5e8a', to: '#3a1d6e', glow: '255,157,77' },
      { from: '#ffd06b', via: '#ff6a6a', to: '#46176a', glow: '255,176,90' },
    ],
    blurbs: [
      "Your aura is running on pure gold today. Whatever you touched, it glowed back. The stars say you're allowed to take the win.",
      'There is a warmth coming off you the universe can feel from here. Keep doing the thing — momentum looks good on you.',
      'Today you were the bright spot. The cosmos is taking notes and quietly rooting for an encore.',
    ],
  },
  serene: {
    moods: ['Serene', 'Tranquil', 'Velvet', 'Still', 'Lull'],
    palettes: [
      { from: '#5fe0c8', via: '#3aa6d6', to: '#1b2b6b', glow: '95,224,200' },
      { from: '#7ae0d0', via: '#4f8fd6', to: '#1d2a5e', glow: '122,224,208' },
    ],
    blurbs: [
      'Your aura is still water tonight. Nothing to chase, nothing to fix. The stars suggest you stay exactly this unbothered.',
      "A soft, low-tide kind of day — and that's a flex. The universe approves of how gently you're moving.",
      'You found the quiet. Guard it. The cosmos says calm is a superpower disguised as a slow afternoon.',
    ],
  },
  tender: {
    moods: ['Tender', 'Fond', 'Rosewater', 'Warm', 'Open'],
    palettes: [
      { from: '#ffd1a8', via: '#ff7eb0', to: '#6a3a8f', glow: '255,126,176' },
      { from: '#ffc6c0', via: '#ff8fb6', to: '#5e3a86', glow: '255,143,182' },
    ],
    blurbs: [
      'Your aura is all warmth and open hands today. The people in your orbit felt it. The stars say love loudly, it suits you.',
      'Something soft is glowing in you — the universe noticed who you held close. Keep your heart this open.',
      "Today ran on small kindnesses, and the cosmos kept the receipts. You made someone's day lighter.",
    ],
  },
  electric: {
    moods: ['Electric', 'Kinetic', 'Charged', 'Vivid', 'Wired'],
    palettes: [
      { from: '#5ad7ff', via: '#8b5cff', to: '#2a1a7a', glow: '139,92,255' },
      { from: '#6ae0ff', via: '#a05cff', to: '#241569', glow: '160,92,255' },
    ],
    blurbs: [
      'Your aura is sparking at the edges — high voltage, fully alive. The stars say ride the current while it is loud.',
      "There is a current running through you the universe can't ignore. Point all that energy at something you love.",
      'Today you were kinetic. The cosmos says channel the buzz before it channels you.',
    ],
  },
  restless: {
    moods: ['Restless', 'Ember', 'Storm', 'Frayed', 'Smoulder'],
    palettes: [
      { from: '#ff8a4c', via: '#e0405f', to: '#2c1450', glow: '224,64,95' },
      { from: '#ff7a4c', via: '#d4365f', to: '#2a1346', glow: '212,54,95' },
    ],
    blurbs: [
      'Your aura is a storm that has not broken yet. The stars get it — some days are weather. Let it pass through you, not at you.',
      'A lot of friction today, and you carried it anyway. The universe says put it down for tonight, it will keep.',
      "You're running hot. The cosmos isn't worried — embers like these are just light that hasn't settled yet.",
    ],
  },
  heavy: {
    moods: ['Hazy', 'Muted', 'Quiet', 'Dim', 'Drift'],
    palettes: [
      { from: '#6b7bc0', via: '#45508f', to: '#1a1f3d', glow: '107,123,192' },
      { from: '#7a83bf', via: '#4a5590', to: '#181d39', glow: '122,131,191' },
    ],
    blurbs: [
      "Your aura is moving slow and low today, and that's allowed. The stars say you don't have to glow to be worthy of the sky.",
      "A muted, foggy kind of day. The universe is sitting with you, no fixing required. Tomorrow's colors will come back.",
      'You made it through a grey one. The cosmos counts that as quiet courage, even if no one clapped.',
    ],
  },
  grounded: {
    moods: ['Grounded', 'Steady', 'Even', 'Rooted', 'Clear'],
    palettes: [
      { from: '#8fd6a0', via: '#4fa58a', to: '#20364a', glow: '143,214,160' },
      { from: '#9bd9a4', via: '#52a07f', to: '#1d3346', glow: '155,217,164' },
    ],
    blurbs: [
      'Your aura is steady, even-keel, both feet on the earth. The stars say ordinary days are the ones that hold everything up.',
      'Nothing dramatic, nothing on fire — just you, holding the line. The universe respects a quiet, solid day.',
      'Today was plain and that is its own kind of magic. The cosmos says steadiness is underrated.',
    ],
  },
} satisfies Record<string, Family>

const LEX = {
  positive: ['happy', 'joy', 'joyful', 'great', 'good', 'love', 'loved', 'amazing', 'wonderful', 'grateful', 'thankful', 'proud', 'win', 'won', 'success', 'beautiful', 'fun', 'laughed', 'laugh', 'smile', 'smiled', 'excited', 'hopeful', 'hope', 'peace', 'peaceful', 'calm', 'relaxed', 'content', 'accomplished', 'productive', 'energized', 'glad', 'blessed', 'delighted', 'cozy', 'warm', 'lovely', 'nice', 'sweet', 'best'],
  negative: ['sad', 'tired', 'exhausted', 'drained', 'stressed', 'stress', 'anxious', 'anxiety', 'angry', 'mad', 'frustrated', 'frustrating', 'overwhelmed', 'lonely', 'hurt', 'cried', 'crying', 'bad', 'awful', 'terrible', 'rough', 'hard', 'difficult', 'sick', 'worried', 'worry', 'disappointed', 'lost', 'empty', 'numb', 'heavy', 'burnout', 'dread', 'annoyed', 'upset', 'tough', 'miserable'],
  energy: ['excited', 'energized', 'buzzing', 'rush', 'deadline', 'deadlines', 'busy', 'hectic', 'chaos', 'sprint', 'party', 'danced', 'dancing', 'run', 'running', 'workout', 'adrenaline', 'frantic', 'wild', 'crazy', 'manic', 'angry', 'mad', 'race', 'raced', 'packed', 'nonstop'],
  calm: ['calm', 'peace', 'peaceful', 'relaxed', 'rest', 'rested', 'quiet', 'slow', 'gentle', 'still', 'cozy', 'meditate', 'meditated', 'breathe', 'nap', 'sleep', 'slept', 'tea', 'content', 'serene', 'unwind', 'chill'],
  tender: ['love', 'loved', 'family', 'friend', 'friends', 'partner', 'hug', 'hugged', 'kind', 'kindness', 'grateful', 'thankful', 'miss', 'missed', 'heart', 'together', 'care', 'cared', 'mom', 'dad', 'daughter', 'son'],
}

function hash(str: string): number {
  let h = 2166136261
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return Math.abs(h)
}

function count(words: string[], set: string[]): number {
  let n = 0
  for (const w of words) if (set.includes(w)) n++
  return n
}

function pick<T>(arr: T[], seed: number): T {
  return arr[seed % arr.length]!
}

type FamilyKey = keyof typeof FAMILIES

function classify(words: string[]): FamilyKey {
  const pos = count(words, LEX.positive)
  const neg = count(words, LEX.negative)
  const energy = count(words, LEX.energy)
  const calm = count(words, LEX.calm)
  const tender = count(words, LEX.tender)

  if (tender >= 2 && neg <= pos) return 'tender'
  if (pos > neg) {
    if (calm > energy) return 'serene'
    if (energy > 0 && calm === 0) return 'electric'
    return 'radiant'
  }
  if (neg > pos) {
    if (energy >= 1) return 'restless'
    return 'heavy'
  }
  if (energy >= 2) return 'electric'
  if (calm >= 1) return 'serene'
  return 'grounded'
}

export function generateAura(sentence: string): Aura {
  const clean = sentence.trim().toLowerCase()
  const words = clean.split(/[^a-z']+/).filter(Boolean)
  const seed = hash(clean || 'aura')
  const family = FAMILIES[classify(words)]
  return {
    mood: pick(family.moods, seed),
    blurb: pick(family.blurbs, seed >> 3),
    palette: pick(family.palettes, seed >> 7),
  }
}
