export interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
  color: string;
}

export const SERVICES: Service[] = [
  {
    id: 'spiritual',
    icon: 'Church',
    title: 'Spiritual Tours',
    description: 'Pilgrimage planning for Panchamahabhut Darshan, Ayodhya, Kashi, Tirupati, Rameshwaram and other sacred circuits.',
    color: 'primary',
  },
  {
    id: 'family',
    icon: 'Users',
    title: 'Family Tours',
    description: 'Comfort-focused family departures with practical pacing, supportive coordination and hand-picked stays.',
    color: 'accent',
  },
  {
    id: 'group',
    icon: 'Bus',
    title: 'Group Departures',
    description: 'Well-managed group journeys from Thane for seasonal specials, fixed departures and senior-friendly tours.',
    color: 'gold',
  },
  {
    id: 'custom',
    icon: 'Map',
    title: 'Custom Planning',
    description: 'Personalised domestic and selected international tours tailored around dates, budget, interests and group size.',
    color: 'primary',
  },
];
