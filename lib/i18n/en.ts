const en = {
  // Navbar
  nav: {
    buy: 'Buy',
    rent: 'Rent',
    sell: 'Sell',
    savedHomes: 'Saved Homes',
    signOut: 'Sign Out',
  },

  // Hero Section
  hero: {
    title: 'Find your',
    titleHighlight: 'sanctuary',
    searchPlaceholder: 'Search by city, neighborhood, or address...',
    searchButton: 'Search',
    filters: 'Filters',
    propertyTypes: {
      all: 'All',
      house: 'House',
      apartment: 'Apartment',
      villa: 'Villa',
      penthouse: 'Penthouse',
    },
  },

  // Featured Collections
  featured: {
    title: 'Featured Collections',
    subtitle: 'Curated properties for the discerning eye.',
    viewAll: 'View all',
  },

  // New in Market
  market: {
    title: 'New in Market',
    subtitle: 'Fresh opportunities added this week.',
    all: 'All',
    buy: 'Buy',
    rent: 'Rent',
  },

  // Filters Modal
  filters: {
    title: 'Filters',
    location: 'Location',
    locationPlaceholder: 'City, neighborhood, or address',
    priceRange: 'Price Range',
    minPrice: 'Min Price',
    maxPrice: 'Max Price',
    propertyType: 'Property Type',
    anyType: 'Any Type',
    house: 'House',
    apartment: 'Apartment',
    condo: 'Condo',
    townhouse: 'Townhouse',
    bedrooms: 'Bedrooms',
    bathrooms: 'Bathrooms',
    amenities: 'Amenities & Features',
    swimmingPool: 'Swimming Pool',
    gym: 'Gym',
    parking: 'Parking',
    airConditioning: 'Air Conditioning',
    highSpeedWifi: 'High-speed Wifi',
    patioTerrace: 'Patio / Terrace',
    clearAll: 'Clear all filters',
    showHomes: 'Show Homes',
  },

  // Property Card
  propertyCard: {
    forSale: 'FOR SALE',
    forRent: 'FOR RENT',
    beds: 'Beds',
    baths: 'Baths',
    perMonth: '/mo',
  },

  // Property Header
  propertyHeader: {
    topRatedAgent: 'Top Rated Agent',
    scheduleVisit: 'Schedule Visit',
    contactAgent: 'Contact Agent',
  },

  // Property Features
  propertyFeatures: {
    title: 'Property Features',
    squareMeters: 'Square Meters',
    bedrooms: 'Bedrooms',
    bathrooms: 'Bathrooms',
    garage: 'Garage',
    aboutHome: 'About this home',
    description1: (location: string) =>
      `Experience modern luxury in ${location}. Designed with an emphasis on indoor-outdoor living, the residence features floor-to-ceiling glass walls that flood the interiors with natural light.`,
    description2:
      'The open-concept kitchen is equipped with top-of-the-line appliances and custom cabinetry, perfect for culinary enthusiasts. Retreat to the primary suite, a sanctuary of relaxation with a spa-inspired bath and private balcony.',
    readMore: 'Read more',
    amenities: 'Amenities',
    smartHome: 'Smart Home System',
    swimmingPool: 'Swimming Pool',
    centralHVAC: 'Central Heating & Cooling',
    evCharging: 'Electric Vehicle Charging',
    privateGym: 'Private Gym',
    wineCellar: 'Wine Cellar',
  },

  // Estimated Payment
  payment: {
    title: 'Estimated Payment',
    startingFrom: 'Starting from',
    withDown: 'with 20% down',
    calculateMortgage: 'Calculate Mortgage',
  },

  // Language Selector
  language: {
    label: 'Language',
  },
  // Pagination
  pagination: {
    prev: 'Prev',
    next: 'Next',
  },
};

export default en;
export type Translations = typeof en;
