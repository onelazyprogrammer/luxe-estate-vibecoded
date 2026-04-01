import { Translations } from './en';

const es: Translations = {
  // Navbar
  nav: {
    buy: 'Comprar',
    rent: 'Alquilar',
    sell: 'Vender',
    savedHomes: 'Casas Guardadas',
    signOut: 'Cerrar Sesión',
  },

  // Hero Section
  hero: {
    title: 'Encuentra tu',
    titleHighlight: 'santuario',
    searchPlaceholder: 'Buscar por ciudad, barrio o dirección...',
    searchButton: 'Buscar',
    filters: 'Filtros',
    propertyTypes: {
      all: 'Todos',
      house: 'Casa',
      apartment: 'Apartamento',
      villa: 'Villa',
      penthouse: 'Ático',
    },
  },

  // Featured Collections
  featured: {
    title: 'Colecciones Destacadas',
    subtitle: 'Propiedades curadas para el ojo exigente.',
    viewAll: 'Ver todas',
  },

  // New in Market
  market: {
    title: 'Nuevo en el Mercado',
    subtitle: 'Nuevas oportunidades agregadas esta semana.',
    all: 'Todas',
    buy: 'Comprar',
    rent: 'Alquilar',
  },

  // Filters Modal
  filters: {
    title: 'Filtros',
    location: 'Ubicación',
    locationPlaceholder: 'Ciudad, barrio o dirección',
    priceRange: 'Rango de Precios',
    minPrice: 'Precio Mín',
    maxPrice: 'Precio Máx',
    propertyType: 'Tipo de Propiedad',
    anyType: 'Cualquier Tipo',
    house: 'Casa',
    apartment: 'Apartamento',
    condo: 'Condominio',
    townhouse: 'Adosado',
    bedrooms: 'Habitaciones',
    bathrooms: 'Baños',
    amenities: 'Comodidades y Detalles',
    swimmingPool: 'Piscina',
    gym: 'Gimnasio',
    parking: 'Estacionamiento',
    airConditioning: 'Aire Acondicionado',
    highSpeedWifi: 'Wifi de alta velocidad',
    patioTerrace: 'Patio / Terraza',
    clearAll: 'Borrar todos',
    showHomes: 'Mostrar Casas',
  },

  // Property Card
  propertyCard: {
    forSale: 'EN VENTA',
    forRent: 'EN ALQUILER',
    beds: 'Camas',
    baths: 'Baños',
    perMonth: '/mes',
  },

  // Property Header
  propertyHeader: {
    topRatedAgent: 'Agente Mejor Calificado',
    scheduleVisit: 'Agendar Visita',
    contactAgent: 'Contactar Agente',
  },

  // Property Features
  propertyFeatures: {
    title: 'Características de la Propiedad',
    squareMeters: 'Metros Cuadrados',
    bedrooms: 'Habitaciones',
    bathrooms: 'Baños',
    garage: 'Garaje',
    aboutHome: 'Acerca de esta casa',
    description1: (location: string) =>
      `Experimenta el lujo moderno en ${location}. Diseñada con un énfasis en la vida interior y exterior, la residencia cuenta con paredes de vidrio de piso a techo que inundan los interiores de luz natural.`,
    description2:
      'La cocina de concepto abierto está equipada con electrodomésticos de primera línea y gabinetes personalizados, perfectos para los entusiastas culinarios. Retírate a la suite principal, un santuario de relajación con un baño inspirado en un spa y balcón privado.',
    readMore: 'Leer más',
    amenities: 'Comodidades',
    smartHome: 'Sistema de Casa Inteligente',
    swimmingPool: 'Piscina',
    centralHVAC: 'Calefacción y Aire Central',
    evCharging: 'Carga para VE',
    privateGym: 'Gimnasio Privado',
    wineCellar: 'Bodega de Vinos',
  },

  // Estimated Payment
  payment: {
    title: 'Pago Estimado',
    startingFrom: 'Desde',
    withDown: 'con 20% inicial',
    calculateMortgage: 'Calcular Hipoteca',
  },

  // Language Selector
  language: {
    label: 'Idioma',
  },
  // Paginación
  pagination: {
    prev: 'Anterior',
    next: 'Siguiente',
  },
};

export default es;
