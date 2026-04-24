import type {
  Gender,
  TravelerType,
  SkinTone,
  StyleDNA,
  Palette,
} from './store';

export const GENDER_OPTIONS: { id: Gender; label: string; sub: string }[] = [
  { id: 'woman', label: 'Woman', sub: 'SHE / HER' },
  { id: 'man', label: 'Man', sub: 'HE / HIM' },
  { id: 'na', label: 'Prefer not to say', sub: 'UNISEX MOODBOARD' },
];

export const TRAVELER_OPTIONS: { id: TravelerType; label: string }[] = [
  { id: 'business', label: 'Business' },
  { id: 'student', label: 'Student' },
  { id: 'foodie', label: 'Foodie' },
  { id: 'culture', label: 'Culture & museums' },
  { id: 'adventure', label: 'Adventure & outdoors' },
  { id: 'beach', label: 'Beach & island' },
  { id: 'nightlife', label: 'Nightlife' },
  { id: 'photo', label: 'Photography' },
  { id: 'shopping', label: 'Shopping' },
  { id: 'leisure', label: 'Slow leisure' },
];

export const SKIN_OPTIONS: { id: SkinTone; label: string; swatch: string | null }[] = [
  { id: 'fair', label: 'Fair', swatch: '#F5D6C0' },
  { id: 'light', label: 'Light', swatch: '#E8B894' },
  { id: 'medium', label: 'Medium', swatch: '#C89472' },
  { id: 'tan', label: 'Tan', swatch: '#9E6B4A' },
  { id: 'deep', label: 'Deep', swatch: '#5C3820' },
  { id: 'na', label: 'Skip', swatch: null },
];

// Style DNA — 9 options, balanced. Order matters: unisex first, specific last.
export const STYLE_OPTIONS: {
  id: StyleDNA;
  label: string;
  desc: string;
  gradient: string;
}[] = [
  {
    id: 'minimalist',
    label: 'Minimalist',
    desc: 'Clean lines, neutral tones',
    gradient: 'linear-gradient(135deg, #EFE5D5 0%, #D9CEBA 100%)',
  },
  {
    id: 'denim',
    label: 'Casual denim',
    desc: 'Denim on denim, t-shirt basics',
    gradient: 'linear-gradient(135deg, #A9B6C7 0%, #5B6B80 100%)',
  },
  {
    id: 'smart',
    label: 'Smart casual',
    desc: 'Blazers, trousers, clean shoes',
    gradient: 'linear-gradient(135deg, #3D2817 0%, #6B4A32 100%)',
  },
  {
    id: 'sporty',
    label: 'Sporty',
    desc: 'Sneakers, jacket, comfy pants',
    gradient: 'linear-gradient(135deg, #6B8E6B 0%, #2E4F8B 100%)',
  },
  {
    id: 'formal',
    label: 'Formal',
    desc: 'Trousers, shirts, oxfords or heels',
    gradient: 'linear-gradient(135deg, #1A1A1A 0%, #4A4A48 100%)',
  },
  {
    id: 'streetwear',
    label: 'Streetwear',
    desc: 'Graphic tees, cargo, statement sneakers',
    gradient: 'linear-gradient(135deg, #D97A2E 0%, #1A1A1A 100%)',
  },
  {
    id: 'feminine',
    label: 'Feminine',
    desc: 'Dresses, skirts, soft textures',
    gradient: 'linear-gradient(135deg, #F0D5CF 0%, #D9A5A0 100%)',
  },
  {
    id: 'muslim',
    label: 'Modern muslim',
    desc: 'Modest, elegant, hijab-friendly',
    gradient: 'linear-gradient(135deg, #D4C8B0 0%, #8B7355 100%)',
  },
  {
    id: 'korean',
    label: 'Korean casual',
    desc: 'Oversized fits, soft layers',
    gradient: 'linear-gradient(135deg, #F7E8D9 0%, #C9A68A 100%)',
  },
];

export const PALETTE_OPTIONS: {
  id: Palette;
  label: string;
  desc: string;
  swatches: string[];
}[] = [
  {
    id: 'beige',
    label: 'Beige muted',
    desc: 'Quiet luxury neutrals',
    swatches: ['#F3EADE', '#D9CEBA', '#8B7355', '#5C4632'],
  },
  {
    id: 'minimal',
    label: 'Minimalist mono',
    desc: 'Black, white, grey only',
    swatches: ['#FFFFFF', '#E8E8E6', '#4A4A48', '#1A1A1A'],
  },
  {
    id: 'earth',
    label: 'Earth & spice',
    desc: 'Terracotta, rust, olive, mustard',
    swatches: ['#C4633A', '#7A6B2E', '#8B4A23', '#D9A84F'],
  },
  {
    id: 'pastel',
    label: 'Pastel spring',
    desc: 'Soft, airy, cottage-core',
    swatches: ['#F8E1E7', '#FCE8C3', '#D4E9D4', '#C9D8EC'],
  },
  {
    id: 'dark',
    label: 'Dusty autumn',
    desc: 'Dark pastels, muted & moody',
    swatches: ['#8B5A5A', '#6B7A5A', '#8B7355', '#5C4A6B'],
  },
  {
    id: 'jewel',
    label: 'Jewel tones',
    desc: 'Emerald, sapphire, ruby, plum',
    swatches: ['#1F6B4A', '#2E4B8B', '#8B1F3D', '#5C2E6B'],
  },
  {
    id: 'colorblock',
    label: 'Color-block',
    desc: 'Bold two-tone statements',
    swatches: ['#D97A2E', '#2E4F8B', '#F3EADE', '#1A1A1A'],
  },
  {
    id: 'bold',
    label: 'Lively bold',
    desc: 'Color as a statement',
    swatches: ['#D13838', '#E89A2B', '#2E6FB5', '#2D7A3E'],
  },
];

export const MODESTY_LABELS = [
  'Bare it proudly',
  'Relaxed',
  'Middle ground',
  'Covered up',
  'Fully covered',
];

export const MODESTY_DESCRIPTIONS = [
  'Tanks, shorts, skin-out whenever it\u2019s warm enough.',
  'Light layers \u2014 sleeveless is fine, some skin welcome.',
  'A mix \u2014 sleeveless when it\u2019s hot, cover up when the setting asks for it.',
  'Generally covered \u2014 long sleeves, trousers, skirts past the knee.',
  'Fully modest \u2014 hijab / full coverage as a constant.',
];
