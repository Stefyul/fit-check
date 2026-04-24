import type { UserTrip } from './store';
import { findCatalogCity } from './catalog';
import { getAuthoredCity, type CityContent } from './trips';

export interface CityPageData {
  trip: UserTrip;
  tripName: string;
  stopIndex: number; // 0-based
  stopNumber: number; // 1-based
  totalStops: number;
  cityName: string;
  country: string;
  startDate: string;
  endDate: string;
  rangeLabel: string;
  arriving: string;
  content: CityContent | null; // null when city has no authored content
  nextStop: { name: string; slug: string } | null;
}

// Fallback for stubs and coming-soon cities — produces a minimal CityContent
// so the page renders even without authored copy.
export function fallbackContent(slug: string, name: string, country: string): CityContent {
  return {
    slug,
    name,
    country,
    epithet: '*Content coming soon* \u2014 for now, the basics.',
    typical: { high: 20, low: 10 },
    rain: 'Moderate',
    humidity: 60,
    daylight: '\u2014',
    dressCode: 'Check local norms',
    lede: `We haven't written the full ${name} dossier yet. Weather and climate estimates are generic until we do. *Kyoto is fully authored as a reference* \u2014 others will follow.`,
    forecast: [
      { dayOfWeek: 'DAY 1', date: '', high: 20, low: 10, condition: 'partial' },
      { dayOfWeek: 'DAY 2', date: '', high: 21, low: 11, condition: 'partial' },
      { dayOfWeek: 'DAY 3', date: '', high: 19, low: 9, condition: 'cloud' },
      { dayOfWeek: 'DAY 4', date: '', high: 22, low: 12, condition: 'sun' },
      { dayOfWeek: 'DAY 5', date: '', high: 20, low: 10, condition: 'partial' },
    ],
    alerts: [
      { day: 'NOTE', tone: 'info', text: 'Forecast is a placeholder. Real data loads when authored content is added.' },
    ],
    wearIntro: 'Generic placeholder guidance. *Your capsule below still works.*',
    outfits: [
      { name: 'Day look', desc: 'Versatile, layered, easy.', gradient: 'linear-gradient(180deg, #C9BAA2 0%, #8B7355 100%)' },
      { name: 'Evening look', desc: 'One step up, nothing flashy.', gradient: 'linear-gradient(180deg, #3D2817 0%, #5C4632 100%)' },
      { name: 'Active look', desc: 'Sneakers, stretch, ready to walk.', gradient: 'linear-gradient(180deg, #6B7A5A 0%, #3D2817 100%)' },
    ],
    moodboardNote: 'Moodboard coming once this city is fully authored.',
    moodboard: Array(6).fill(null).map((_, i) => ({
      caption: 'Coming soon',
      gradient: `linear-gradient(135deg, hsl(${30 + i * 15}, 30%, 55%), hsl(${15 + i * 10}, 40%, 35%))`,
    })),
    rules: [
      { text: 'Cultural norms research in progress. *Always observe local signs* at temples, mosques, and churches.' },
      { text: 'Photography: ask before shooting people or inside religious sites.' },
      { text: 'Dress a step more conservatively than you would at home, especially in smaller cities.' },
    ],
    capsuleMath: {
      pieces: 9,
      days: 5,
      note: 'Generic capsule math. Real per-city optimization when authored.',
    },
    capsuleHero: {
      caption: 'A baseline capsule \u2014 adjust to the climate.',
      legend: [
        { label: 'Outer layer', role: 'outer', color: '#5C4632' },
        { label: 'Mid layer', role: 'mid', color: '#8B7355' },
        { label: 'Base top', role: 'base', color: '#C4633A' },
        { label: 'Bottom', role: 'bottom', color: '#3D2817' },
        { label: 'Shoes', role: 'foot', color: '#8B6A52' },
      ],
    },
    capsulePieces: [
      { name: 'Tops', qty: 3, color: '#C4633A' },
      { name: 'Bottoms', qty: 3, color: '#3D2817' },
      { name: 'Outer layer', qty: 1, color: '#5C4632' },
      { name: 'Walking shoes', qty: 1, color: '#8B6A52' },
      { name: 'Scarf', qty: 1, color: '#C9BAA2' },
    ],
  };
}

export function resolveCityPage(
  trip: UserTrip,
  citySlug: string
): CityPageData | null {
  const stopIndex = trip.stops.findIndex((s) => s.citySlug === citySlug);
  if (stopIndex < 0) return null;

  const stop = trip.stops[stopIndex];
  const catalog = findCatalogCity(citySlug);
  if (!catalog) return null;

  const authored = getAuthoredCity(citySlug);
  const content = authored || fallbackContent(citySlug, catalog.name, catalog.country);

  const next = trip.stops[stopIndex + 1];
  const nextCatalog = next ? findCatalogCity(next.citySlug) : null;

  const rangeLabel = formatDateRange(stop.startDate, stop.endDate);
  const nights = countNights(stop.startDate, stop.endDate);

  return {
    trip,
    tripName: trip.name || defaultTripName(trip),
    stopIndex,
    stopNumber: stopIndex + 1,
    totalStops: trip.stops.length,
    cityName: catalog.name,
    country: catalog.country,
    startDate: stop.startDate,
    endDate: stop.endDate,
    rangeLabel,
    arriving: `${rangeLabel} \u00b7 ${nights} night${nights === 1 ? '' : 's'}`,
    content,
    nextStop: nextCatalog ? { name: nextCatalog.name, slug: nextCatalog.slug } : null,
  };
}

export function defaultTripName(trip: UserTrip): string {
  if (!trip.stops.length) return 'New saga';
  const firstSlug = trip.stops[0].citySlug;
  const first = findCatalogCity(firstSlug);
  if (!first) return 'New saga';
  // If all stops in same country, call it "[Country] Saga"
  const allSameCountry = trip.stops.every((s) => {
    const c = findCatalogCity(s.citySlug);
    return c?.country === first.country;
  });
  if (allSameCountry) return `${first.country} Saga`;
  return `${first.country} \u2192 beyond`;
}

export function formatDateRange(start: string, end: string): string {
  if (!start || !end) return '\u2014';
  const s = new Date(start + 'T00:00:00');
  const e = new Date(end + 'T00:00:00');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  if (s.getMonth() === e.getMonth()) {
    return `${s.getDate()} \u2014 ${e.getDate()} ${months[e.getMonth()]}`;
  }
  return `${s.getDate()} ${months[s.getMonth()]} \u2014 ${e.getDate()} ${months[e.getMonth()]}`;
}

export function countNights(start: string, end: string): number {
  if (!start || !end) return 0;
  const ms = new Date(end).getTime() - new Date(start).getTime();
  return Math.max(0, Math.round(ms / 86400000));
}
