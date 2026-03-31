import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import FeaturedCollections from '@/components/FeaturedCollections';
import NewInMarket from '@/components/NewInMarket';
import Pagination from '@/components/Pagination';
import { getMarketProperties } from '@/lib/properties';

interface HomeProps {
  searchParams: Promise<{ page?: string; query?: string; type?: string }>;
}

export default async function Home({ searchParams }: HomeProps) {
  const params = await searchParams;
  const currentPage = Math.max(1, parseInt(params.page ?? '1', 10) || 1);
  const query = params.query;
  const propertyType = params.type;

  const { properties, totalPages } = await getMarketProperties(currentPage, 8, query, propertyType);
  const hasFilters = !!(query || propertyType);

  return (
    <>
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <HeroSection />
        {!hasFilters && <FeaturedCollections />}
        <NewInMarket properties={properties} />
        <Pagination currentPage={currentPage} totalPages={totalPages} />
      </main>
    </>
  );
}
