export interface Collection {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  packageCount: number;
  tag: string;
  size: 'large' | 'small';
}

export const COLLECTIONS: Collection[] = [
  {
    id: 'c1',
    title: 'Spiritual Darshan Circuits',
    subtitle: 'Temple towns, sacred routes and guided yatras',
    image: 'https://dosti-tours-and-travels.vercel.app/assets/spiritual-BR0AP9O5.jpg',
    packageCount: 13,
    tag: 'spiritual',
    size: 'large',
  },
  {
    id: 'c2',
    title: 'Family Getaways',
    subtitle: 'Comfortable departures designed for all ages',
    image: 'https://dosti-tours-and-travels.vercel.app/assets/goa-BVBTcejs.jpg',
    packageCount: 16,
    tag: 'family',
    size: 'small',
  },
  {
    id: 'c3',
    title: 'Adventure & Hills',
    subtitle: 'Kashmir, Ladakh, Northeast and mountain circuits',
    image: 'https://dosti-tours-and-travels.vercel.app/assets/ladakh-DFoAq_U9.jpg',
    packageCount: 12,
    tag: 'adventure',
    size: 'small',
  },
  {
    id: 'c4',
    title: 'Seasonal Special Departures',
    subtitle: 'Fixed programs, curated dates and group-ready planning',
    image: 'https://dosti-tours-and-travels.vercel.app/assets/saurashtra-DaEEP_lv.jpg',
    packageCount: 15,
    tag: 'special',
    size: 'large',
  },
  {
    id: 'c5',
    title: 'International Escapes',
    subtitle: 'Popular overseas tours with easy group planning',
    image: '/home-banners/dubai.jpg',
    packageCount: 9,
    tag: 'international',
    size: 'small',
  },
  {
    id: 'c6',
    title: 'Group & Friends Trips',
    subtitle: 'Comfortable departures for reunion-style travel plans',
    image: '/home-banners/chardham.webp',
    packageCount: 11,
    tag: 'group',
    size: 'small',
  },
];
