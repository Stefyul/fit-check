export interface CatalogCity {
  slug: string;
  name: string;
  country: string;
  // has authored content? If false, the city page shows a "coming soon" fallback.
  authored: boolean;
}

export const CATALOG_CITIES: CatalogCity[] = [
  // JAPAN — our hero saga, all 5 stubbed, Kyoto fully authored
  { slug: 'tokyo', name: 'Tokyo', country: 'Japan', authored: true },
  { slug: 'kyoto', name: 'Kyoto', country: 'Japan', authored: true },
  { slug: 'osaka', name: 'Osaka', country: 'Japan', authored: true },
  { slug: 'sapporo', name: 'Sapporo', country: 'Japan', authored: true },
  { slug: 'fukuoka', name: 'Fukuoka', country: 'Japan', authored: true },
  // KOREA
  { slug: 'seoul', name: 'Seoul', country: 'S. Korea', authored: false },
  { slug: 'busan', name: 'Busan', country: 'S. Korea', authored: false },
  // SE ASIA
  { slug: 'hanoi', name: 'Hanoi', country: 'Vietnam', authored: false },
  { slug: 'saigon', name: 'Ho Chi Minh City', country: 'Vietnam', authored: false },
  { slug: 'bangkok', name: 'Bangkok', country: 'Thailand', authored: false },
  { slug: 'chiangmai', name: 'Chiang Mai', country: 'Thailand', authored: false },
  { slug: 'singapore', name: 'Singapore', country: 'Singapore', authored: false },
  { slug: 'denpasar', name: 'Denpasar (Bali)', country: 'Indonesia', authored: false },
  { slug: 'ubud', name: 'Ubud', country: 'Indonesia', authored: false },
  { slug: 'jakarta', name: 'Jakarta', country: 'Indonesia', authored: false },
  { slug: 'manila', name: 'Manila', country: 'Philippines', authored: false },
  // GREATER CHINA
  { slug: 'hongkong', name: 'Hong Kong', country: 'China', authored: false },
  { slug: 'taipei', name: 'Taipei', country: 'Taiwan', authored: false },
  { slug: 'shanghai', name: 'Shanghai', country: 'China', authored: false },
  // S. ASIA
  { slug: 'mumbai', name: 'Mumbai', country: 'India', authored: false },
  { slug: 'delhi', name: 'Delhi', country: 'India', authored: false },
  // MENA
  { slug: 'dubai', name: 'Dubai', country: 'UAE', authored: false },
  { slug: 'istanbul', name: 'Istanbul', country: 'T\u00fcrkiye', authored: false },
  { slug: 'marrakech', name: 'Marrakech', country: 'Morocco', authored: false },
  { slug: 'cairo', name: 'Cairo', country: 'Egypt', authored: false },
  // EUROPE
  { slug: 'paris', name: 'Paris', country: 'France', authored: false },
  { slug: 'london', name: 'London', country: 'UK', authored: false },
  { slug: 'milan', name: 'Milan', country: 'Italy', authored: false },
  { slug: 'rome', name: 'Rome', country: 'Italy', authored: false },
  { slug: 'barcelona', name: 'Barcelona', country: 'Spain', authored: false },
  { slug: 'lisbon', name: 'Lisbon', country: 'Portugal', authored: false },
  { slug: 'amsterdam', name: 'Amsterdam', country: 'Netherlands', authored: false },
  { slug: 'berlin', name: 'Berlin', country: 'Germany', authored: false },
  { slug: 'copenhagen', name: 'Copenhagen', country: 'Denmark', authored: false },
  { slug: 'stockholm', name: 'Stockholm', country: 'Sweden', authored: false },
  { slug: 'reykjavik', name: 'Reykjavik', country: 'Iceland', authored: false },
  { slug: 'zurich', name: 'Zurich', country: 'Switzerland', authored: false },
  // AMERICAS
  { slug: 'nyc', name: 'New York City', country: 'USA', authored: false },
  { slug: 'la', name: 'Los Angeles', country: 'USA', authored: false },
  { slug: 'sf', name: 'San Francisco', country: 'USA', authored: false },
  { slug: 'mexicocity', name: 'Mexico City', country: 'Mexico', authored: false },
  { slug: 'rio', name: 'Rio de Janeiro', country: 'Brazil', authored: false },
  { slug: 'montreal', name: 'Montreal', country: 'Canada', authored: false },
  // OCEANIA
  { slug: 'sydney', name: 'Sydney', country: 'Australia', authored: false },
  { slug: 'melbourne', name: 'Melbourne', country: 'Australia', authored: false },
  // AFRICA
  { slug: 'capetown', name: 'Cape Town', country: 'S. Africa', authored: false },
];

export function findCatalogCity(slug: string): CatalogCity | null {
  return CATALOG_CITIES.find((c) => c.slug === slug) || null;
}
