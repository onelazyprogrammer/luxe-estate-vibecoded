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
  image: string;
  images: string[];
  beds: number;
  baths: number;
  area: number;
  is_featured: boolean;
  created_at: string;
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
): Promise<PaginatedProperties> {
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  const { data, count, error } = await supabase
    .from('properties')
    .select('*', { count: 'exact' })
    .eq('is_featured', false)
    .order('created_at', { ascending: true })
    .range(from, to);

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
    .order('created_at', { ascending: false });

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
