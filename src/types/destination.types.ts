export interface Destination {
  id: string;
  slug: string;
  name: string;
  country: string;
  category: 'domestic' | 'international';
  image: string;
  tagline: string;
  packageCount: number;
  startingPrice: number;
}
