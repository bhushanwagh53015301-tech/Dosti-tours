export interface Stat {
  id: string;
  value: number;
  suffix: string;
  label: string;
  icon: string;
}

export const STATS: Stat[] = [
  { id: 's1', value: 10, suffix: '+', label: 'Years of Trust', icon: 'Award' },
  { id: 's2', value: 100, suffix: '+', label: 'Tour Options', icon: 'Map' },
  { id: 's3', value: 14, suffix: '+', label: 'Featured Destinations', icon: 'Globe' },
  { id: 's4', value: 2, suffix: '', label: 'Founders Guiding The Brand', icon: 'Users' },
  { id: 's5', value: 24, suffix: '/7', label: 'Enquiry Support Mindset', icon: 'Star' },
];
