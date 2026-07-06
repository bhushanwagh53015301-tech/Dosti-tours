export interface PriceInfo {
  original: number;
  discounted: number;
  currency: string;
  perPerson: boolean;
}

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  activities: string[];
  meals: ('Breakfast' | 'Lunch' | 'Dinner')[];
  accommodation?: string;
}

export interface TourPackage {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  destination: string;
  country: string;
  category: 'domestic' | 'international';
  tags: string[];
  duration: { nights: number; days: number };
  price: PriceInfo;
  rating: number;
  reviewCount: number;
  images: string[];
  coverImage: string;
  highlights: string[];
  inclusions: string[];
  exclusions: string[];
  itinerary: ItineraryDay[];
  departureCity: string;
  groupSize: string;
  featured: boolean;
  trending: boolean;
  badge?: 'Best Seller' | 'New' | 'Limited' | 'Hot Deal';
}
