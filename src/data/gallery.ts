export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  destination: string;
}

export const GALLERY_IMAGES: GalleryImage[] = [
  { id: 'g1',  src: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=600&q=80&auto=format&fit=crop', alt: 'Kerala backwaters', destination: 'Kerala' },
  { id: 'g2',  src: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80&auto=format&fit=crop', alt: 'Bali rice terraces', destination: 'Bali' },
  { id: 'g3',  src: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=600&q=80&auto=format&fit=crop', alt: 'Rajasthan fort', destination: 'Rajasthan' },
  { id: 'g4',  src: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=80&auto=format&fit=crop', alt: 'Dubai skyline', destination: 'Dubai' },
  { id: 'g5',  src: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=600&q=80&auto=format&fit=crop', alt: 'Kashmir valley', destination: 'Kashmir' },
  { id: 'g6',  src: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=600&q=80&auto=format&fit=crop', alt: 'Vietnam Ha Long Bay', destination: 'Vietnam' },
  { id: 'g7',  src: 'https://images.unsplash.com/photo-1504893524553-b855bce32c67?w=600&q=80&auto=format&fit=crop', alt: 'Ladakh landscape', destination: 'Ladakh' },
  { id: 'g8',  src: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&q=80&auto=format&fit=crop', alt: 'Japan cherry blossoms', destination: 'Japan' },
  { id: 'g9',  src: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=600&q=80&auto=format&fit=crop', alt: 'Thailand beach', destination: 'Thailand' },
  { id: 'g10', src: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&q=80&auto=format&fit=crop', alt: 'Goa beach', destination: 'Goa' },
  { id: 'g11', src: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=600&q=80&auto=format&fit=crop', alt: 'Singapore skyline', destination: 'Singapore' },
  { id: 'g12', src: 'https://images.unsplash.com/photo-1588083949404-c4f1ed1323b3?w=600&q=80&auto=format&fit=crop', alt: 'Himachal mountains', destination: 'Himachal' },
];
