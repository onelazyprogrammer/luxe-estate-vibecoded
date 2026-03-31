export interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  pricePerMonth?: number;
  type: 'sale' | 'rent';
  status?: string; // e.g., 'Exclusive', 'New Arrival'
  images: string[];
  beds: number;
  baths: number;
  area: number;
  isFeatured?: boolean;
}

export const featuredProperties: Property[] = [
  {
    id: 'f1',
    title: 'The Glass Pavilion',
    location: 'Beverly Hills, California',
    price: 5250000,
    type: 'sale',
    status: 'Exclusive',
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80'
    ],
    beds: 5,
    baths: 4.5,
    area: 4200,
    isFeatured: true,
  },
  {
    id: 'f2',
    title: 'Azure Heights Penthouse',
    location: 'Downtown, Vancouver',
    price: 3800000,
    type: 'sale',
    status: 'New Arrival',
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80'
    ],
    beds: 3,
    baths: 3,
    area: 2100,
    isFeatured: true,
  }
];

export const marketProperties: Property[] = [
  {
    id: 'm1',
    title: 'Modern Family Home',
    location: '123 Pine St, Seattle',
    price: 850000,
    type: 'sale',
    images: [
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80'
    ],
    beds: 3,
    baths: 2,
    area: 120,
  },
  {
    id: 'm2',
    title: 'Urban Loft',
    location: '456 Elm Ave, Portland',
    price: 3200,
    pricePerMonth: 3200,
    type: 'rent',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80'
    ],
    beds: 1,
    baths: 1,
    area: 85,
  },
  {
    id: 'm3',
    title: 'Highland Retreat',
    location: '789 Mountain Rd, Bend',
    price: 620000,
    type: 'sale',
    images: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80'
    ],
    beds: 2,
    baths: 2,
    area: 98,
  },
  {
    id: 'm4',
    title: 'Sea View Penthouse',
    location: '321 Ocean Dr, Miami',
    price: 4500,
    pricePerMonth: 4500,
    type: 'rent',
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80'
    ],
    beds: 3,
    baths: 3,
    area: 180,
  },
  {
    id: 'm5',
    title: 'Central Studio',
    location: '555 Main St, Chicago',
    price: 550000,
    type: 'sale',
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80'
    ],
    beds: 1,
    baths: 1,
    area: 50,
  },
  {
    id: 'm6',
    title: 'Garden Villa',
    location: '999 Oak Ln, Austin',
    price: 2800,
    pricePerMonth: 2800,
    type: 'rent',
    images: [
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80'
    ],
    beds: 2,
    baths: 2,
    area: 110,
  },
  {
    id: 'm7',
    title: 'Riverside Cabin',
    location: '12 River Rd, Denver',
    price: 450000,
    type: 'sale',
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80'
    ],
    beds: 3,
    baths: 2,
    area: 150,
  },
  {
    id: 'm8',
    title: 'Lakeside Mansion',
    location: '88 Lakeview Dr, Geneva',
    price: 3200000,
    type: 'sale',
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80'
    ],
    beds: 6,
    baths: 5,
    area: 600,
  },
  {
    id: 'm9',
    title: 'Sunrise Apartment',
    location: '44 East St, New York',
    price: 3500,
    pricePerMonth: 3500,
    type: 'rent',
    images: [
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80'
    ],
    beds: 2,
    baths: 1,
    area: 80,
  },
  {
    id: 'm10',
    title: 'Sunset Villa',
    location: '77 West Blvd, Los Angeles',
    price: 1550000,
    type: 'sale',
    images: [
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80'
    ],
    beds: 4,
    baths: 3,
    area: 250,
  },
  {
    id: 'm11',
    title: 'Downtown Studio',
    location: '101 Center Sq, San Francisco',
    price: 2500,
    pricePerMonth: 2500,
    type: 'rent',
    images: [
      'https://images.unsplash.com/photo-1449844908441-8829872d2607?w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80'
    ],
    beds: 1,
    baths: 1,
    area: 45,
  },
  {
    id: 'm12',
    title: 'Suburbia House',
    location: '202 Suburb Ln, Dallas',
    price: 600000,
    type: 'sale',
    images: [
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80'
    ],
    beds: 3,
    baths: 2.5,
    area: 180,
  },
  {
    id: 'm13',
    title: 'Beachfront Condo',
    location: '303 Ocean Ave, Honolulu',
    price: 5000,
    pricePerMonth: 5000,
    type: 'rent',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80'
    ],
    beds: 2,
    baths: 2,
    area: 110,
  },
  {
    id: 'm14',
    title: 'Historic Townhouse',
    location: '404 Old Town Rd, Boston',
    price: 850000,
    type: 'sale',
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80'
    ],
    beds: 3,
    baths: 2,
    area: 140,
  },
  {
    id: 'm15',
    title: 'Modern Condo',
    location: '505 New St, Chicago',
    price: 3800,
    pricePerMonth: 3800,
    type: 'rent',
    images: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80'
    ],
    beds: 2,
    baths: 2,
    area: 95,
  },
  {
    id: 'm16',
    title: 'Luxury Penthouse',
    location: '606 Sky Way, Las Vegas',
    price: 2500000,
    type: 'sale',
    images: [
      'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80'
    ],
    beds: 4,
    baths: 4,
    area: 320,
  }
];
