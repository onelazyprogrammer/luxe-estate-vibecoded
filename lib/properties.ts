import { supabase } from './supabase';

export interface Property {
  id: string;
  slug: string;
  title: string;
  location: string;
  price: number;
  price_per_month: number | null;
  type: 'sale' | 'rent';
  status: string | null;
  images: string[];
  beds: number;
  baths: number;
  area: number;
  is_featured: boolean;
  created_at: string;
  description?: string;
  year_built?: number;
  parking?: number;
  amenities?: string[];
  property_type?: string;
  latitude?: number;
  longitude?: number;
}

export interface PaginatedProperties {
  properties: Property[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export const PAGE_SIZE = 8;

export async function getMarketProperties(
  page: number = 1,
  pageSize: number = PAGE_SIZE,
  query?: string,
  propertyType?: string,
): Promise<PaginatedProperties> {
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  let queryBuilder = supabase
    .from('properties')
    .select('*', { count: 'exact' })
    .eq('is_featured', false)
    .order('created_at', { ascending: true });

  if (query) {
    queryBuilder = queryBuilder.or(`title.ilike.%${query}%,location.ilike.%${query}%`);
  }

  if (propertyType && propertyType !== 'All') {
    queryBuilder = queryBuilder.ilike('title', `%${propertyType}%`);
  }

  const { data, count, error } = await queryBuilder.range(from, to);

  if (error) {
    throw new Error(`Failed to fetch properties: ${error.message}`);
  }

  const total = count ?? 0;

  return {
    properties: (data as Property[]) ?? [],
    total,
    page,
    pageSize,
    totalPages: Math.ceil(total / pageSize),
  };
}

export async function getFeaturedProperties(): Promise<Property[]> {
  const { data, error } = await supabase
    .from('properties')
    .select('*')
    .eq('is_featured', true)
    .order('created_at', { ascending: false })
    .limit(2);

  if (error) {
    throw new Error(`Failed to fetch featured properties: ${error.message}`);
  }

  return (data as Property[]) ?? [];
}

export async function getPropertyBySlug(slug: string): Promise<Property | null> {
  const { data, error } = await supabase
    .from('properties')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error) {
    if (error.code === 'PGRST116') return null; // Not found
    throw new Error(`Failed to fetch property: ${error.message}`);
  }

  return data as Property;
}
