export interface WeatherDay {
  dayOfWeek: string;
  date: string;
  high: number;
  low: number;
  condition: 'sun' | 'cloud' | 'partial' | 'rain' | 'snow';
}

export interface ForecastAlert {
  day: string;
  tone: 'info' | 'rain' | 'cold' | 'sun';
  text: string;
}

export interface OutfitCard {
  name: string;
  desc: string;
  gradient: string;
}

export interface MoodboardTile {
  caption: string;
  gradient: string;
}

export interface CapsulePiece {
  name: string;
  qty: number;
  color: string;
}

export interface CapsuleHeroPiece {
  label: string;
  role: string;
  color: string;
  opacity?: number;
}

export interface QuietRule {
  text: string;
}

export interface CityContent {
  slug: string;
  name: string;
  country: string;
  epithet: string;
  typical: { high: number; low: number };
  rain: 'Low' | 'Moderate' | 'High';
  humidity: number;
  daylight: string;
  dressCode: string;
  lede: string;
  forecast: WeatherDay[];
  alerts: ForecastAlert[];
  wearIntro: string;
  outfits: OutfitCard[];
  moodboardNote: string;
  moodboard: MoodboardTile[];
  rules: QuietRule[];
  capsuleMath: {
    pieces: number;
    days: number;
    note: string;
  };
  capsuleHero: {
    caption: string;
    legend: CapsuleHeroPiece[];
  };
  capsulePieces: CapsulePiece[];
}

// ============================================================
// AUTHORED CITY CONTENT
// v1 has Kyoto fully authored + 4 Japan stubs with unique epithets.
// ============================================================

const kyoto: CityContent = {
  slug: 'kyoto',
  name: 'Kyoto',
  country: 'Japan',
  epithet: 'city of a thousand temples, the old capital still whispering.',
  typical: { high: 17, low: 11 },
  rain: 'Low',
  humidity: 55,
  daylight: '6:25 \u2014 16:50',
  dressCode: 'Modest at temples',
  lede: "Kyoto doesn't announce itself. It lets you find it \u2014 in a wooden alley in Gion, halfway up the steps to Fushimi Inari, across the raked gravel of Ry\u014dan-ji. Pack things that *move quietly*. The city is already perfectly composed.",
  forecast: [
    { dayOfWeek: 'FRI', date: '2026-11-14', high: 16, low: 9, condition: 'sun' },
    { dayOfWeek: 'SAT', date: '2026-11-15', high: 17, low: 10, condition: 'partial' },
    { dayOfWeek: 'SUN', date: '2026-11-16', high: 14, low: 11, condition: 'rain' },
    { dayOfWeek: 'MON', date: '2026-11-17', high: 13, low: 7, condition: 'cloud' },
    { dayOfWeek: 'TUE', date: '2026-11-18', high: 16, low: 9, condition: 'sun' },
  ],
  alerts: [
    {
      day: 'SUN \u00b7 16',
      tone: 'rain',
      text: '*Pack a compact umbrella* \u2014 rain forecast most of the day. A water-resistant coat wouldn\u2019t hurt either.',
    },
    {
      day: 'MON \u00b7 17',
      tone: 'cold',
      text: '*Coldest day of the trip.* Add the merino base layer \u2014 7\u00b0 at sunrise is real cold in a wool cardigan alone.',
    },
    {
      day: 'EVERY DAY',
      tone: 'info',
      text: 'Sun sets at *16:50* \u2014 temperature drops 5\u00b0 within an hour. Always carry the cardigan.',
    },
    {
      day: 'FRI \u00b7 TUE',
      tone: 'sun',
      text: 'Bright, low autumn sun \u2014 *sunglasses matter*. Momiji season photos will thank you.',
    },
  ],
  wearIntro:
    'Trousers that break at the ankle. A wool cardigan you can peel off in a warm cafe and slip back on at the temple gate. *Leather loafers for temple stones, a silk scarf for train cold.* The city dresses in earth tones \u2014 terracotta, moss, umber \u2014 so lean that direction.',
  outfits: [
    {
      name: 'Temple day',
      desc: 'Wool cardigan, straight trousers, leather loafers. Silk scarf for shoulder cover.',
      gradient: 'linear-gradient(180deg, #C4633A 0%, #8B7355 50%, #3D2817 100%)',
    },
    {
      name: 'Kaiseki evening',
      desc: 'Dark knit, midi skirt, clean ankle boots. One piece of gold jewelry.',
      gradient: 'linear-gradient(180deg, #3D2817 0%, #5C4632 50%, #6B7A5A 100%)',
    },
    {
      name: 'Arashiyama walk',
      desc: 'Overcoat, chunky knit, relaxed trousers, walking shoes.',
      gradient: 'linear-gradient(180deg, #D9A84F 0%, #8B4A23 50%, #5C4632 100%)',
    },
  ],
  moodboardNote:
    'Momiji season. The city wears terracotta, ochre, and rust \u2014 your palette should answer in kind.',
  moodboard: [
    { caption: 'Fushimi Inari, autumn gold', gradient: 'linear-gradient(135deg, #E89A2B 0%, #C4633A 50%, #8B2A2A 100%)' },
    { caption: 'Tofuku-ji maple canopy', gradient: 'linear-gradient(150deg, #D9A84F 0%, #8B4A23 60%, #3D2817 100%)' },
    { caption: 'Tea house warmth after dusk', gradient: 'linear-gradient(135deg, #F0D5CF 0%, #D4A58E 50%, #8B6A52 100%)' },
    { caption: 'Gion lanterns, November chill', gradient: 'linear-gradient(160deg, #3D2817 0%, #5C3820 50%, #8B4A23 100%)' },
    { caption: 'Ry\u014dan-ji, raked gravel', gradient: 'linear-gradient(145deg, #C9BAA2 0%, #8B7355 50%, #5C4632 100%)' },
    { caption: 'Momiji at peak \u2014 late Nov', gradient: 'linear-gradient(135deg, #E89A2B 0%, #8B2A2A 50%, #3D2817 100%)' },
  ],
  rules: [
    { text: '*Shoes off at temples.* Slip-ons are a kindness to yourself. Clean socks are a kindness to everyone else.' },
    { text: 'Cover shoulders at shrines \u2014 a scarf draped over a sleeveless top does the job.' },
    { text: 'Photography restricted in some temple halls. Look for the *no-camera* pictogram near entrances.' },
    { text: 'Gion\u2019s geiko district has a *no-photography* rule on private streets. Obey it. Fines are real.' },
    { text: 'Voices drop in residential alleys. The quiet is a feature, not a bug.' },
  ],
  capsuleMath: {
    pieces: 9,
    days: 5,
    note: 'Every top layers under the cardigan. Skirt and trousers both work with the loafers. Nothing wasted, everything repeats.',
  },
  capsuleHero: {
    caption: 'Earth tones, layered light to heavy. Everything talks to everything else.',
    legend: [
      { label: 'Light overcoat', role: 'outer', color: '#5C4632' },
      { label: 'Wool cardigan', role: 'mid', color: '#8B7355' },
      { label: 'Long-sleeve top', role: 'base', color: '#C4633A' },
      { label: 'Straight trousers', role: 'bottom', color: '#3D2817' },
      { label: 'Leather loafers', role: 'foot', color: '#8B6A52' },
      { label: 'Silk scarf', role: 'accent', color: '#C4633A', opacity: 0.85 },
    ],
  },
  capsulePieces: [
    { name: 'Long-sleeve tops', qty: 2, color: '#C4633A' },
    { name: 'Merino base layer', qty: 1, color: '#C9BAA2' },
    { name: 'Wool cardigan', qty: 1, color: '#8B7355' },
    { name: 'Light overcoat', qty: 1, color: '#5C4632' },
    { name: 'Straight trousers', qty: 1, color: '#3D2817' },
    { name: 'Midi skirt', qty: 1, color: '#6B7A5A' },
    { name: 'Leather loafers', qty: 1, color: '#8B6A52' },
    { name: 'Silk scarf', qty: 1, color: '#C4633A' },
  ],
};

// Stubs — reuse kyoto's structure but with unique epithet and climate baselines.
// Real authored content comes in Phase 3.
function stub(base: CityContent, over: Partial<CityContent>): CityContent {
  return { ...base, ...over };
}

const tokyo = stub(kyoto, {
  slug: 'tokyo',
  name: 'Tokyo',
  country: 'Japan',
  epithet: 'a thousand cities stacked on top of each other, all humming at once.',
  typical: { high: 16, low: 9 },
  dressCode: 'Anything goes, lean polished',
});

const sapporo = stub(kyoto, {
  slug: 'sapporo',
  name: 'Sapporo',
  country: 'Japan',
  epithet: 'where the snow sets the terms, and the ramen rewards patience.',
  typical: { high: 1, low: -6 },
  rain: 'Moderate',
  humidity: 70,
  dressCode: 'Layer heavy, waterproof shoes',
});

const osaka = stub(kyoto, {
  slug: 'osaka',
  name: 'Osaka',
  country: 'Japan',
  epithet: 'the neon kitchen. louder than Kyoto, warmer than Tokyo.',
  typical: { high: 17, low: 10 },
  dressCode: 'Casual, expressive',
});

const fukuoka = stub(kyoto, {
  slug: 'fukuoka',
  name: 'Fukuoka',
  country: 'Japan',
  epithet: 'the south\u2019s mild secret \u2014 pork broth and ocean air.',
  typical: { high: 18, low: 12 },
  dressCode: 'Casual, breathable',
});

export const AUTHORED_CITIES: Record<string, CityContent> = {
  kyoto,
  tokyo,
  sapporo,
  osaka,
  fukuoka,
};

export function getAuthoredCity(slug: string): CityContent | null {
  return AUTHORED_CITIES[slug] || null;
}

// Inline *emphasis* parser
export function renderEmphasis(text: string): { type: 'text' | 'em'; content: string }[] {
  const out: { type: 'text' | 'em'; content: string }[] = [];
  const parts = text.split('*');
  parts.forEach((part, i) => {
    if (part === '') return;
    out.push({ type: i % 2 === 1 ? 'em' : 'text', content: part });
  });
  return out;
}
