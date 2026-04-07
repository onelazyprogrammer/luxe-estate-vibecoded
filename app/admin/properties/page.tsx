import { createClient } from '@/lib/supabase-server';
import { Property } from '@/lib/properties';
import Pagination from '@/components/Pagination/Pagination';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

const PAGE_SIZE = 8;

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

interface Props {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function AdminPropertiesPage({ searchParams }: Props) {
  const supabase = await createClient();
  const params = await searchParams;
  const page = parseInt(params.page as string) || 1;
  const from = (page - 1) * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;

  const { data: properties, error, count } = await supabase
    .from('properties')
    .select('*', { count: 'exact' })
    .order('created_at', { ascending: false })
    .range(from, to);

  if (error) {
    return <div className="p-4 text-red-500">Error loading properties: {error.message}</div>;
  }

  const { data: allStats } = await supabase
    .from('properties')
    .select('status');

  const activeCount = allStats?.filter(p => !p.status || p.status === 'active').length || 0;
  const pendingCount = allStats?.filter(p => p.status === 'pending').length || 0;

  return (
    <div className="flex flex-col min-h-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-nordic tracking-tight">Mis Propiedades</h1>
          <p className="text-zinc-500 mt-1">Gestiona tu portafolio y realiza un seguimiento del rendimiento.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="bg-white border border-zinc-200 text-nordic hover:bg-zinc-50 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors shadow-sm inline-flex items-center gap-2">
            <span className="material-icons text-base">filter_list</span> Filtrar
          </button>
          <Link href="/admin/properties/new" className="bg-mosque hover:bg-mosque/90 text-white px-5 py-2.5 rounded-lg text-sm font-medium shadow-md shadow-mosque/20 transition-all transform hover:-translate-y-0.5 inline-flex items-center gap-2">
            <span className="material-icons text-base">add</span> Añadir Nueva Propiedad
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-5 rounded-xl border border-zinc-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-zinc-500">Total de Listados</p>
            <p className="text-2xl font-bold text-nordic mt-1">{count || 0}</p>
          </div>
          <div className="h-10 w-10 rounded-full bg-mosque/10 flex items-center justify-center text-mosque">
            <span className="material-icons">apartment</span>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-zinc-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-zinc-500">Propiedades Activas</p>
            <p className="text-2xl font-bold text-nordic mt-1">{activeCount}</p>
          </div>
          <div className="h-10 w-10 rounded-full bg-hint-green/30 flex items-center justify-center text-mosque">
            <span className="material-icons">check_circle</span>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-zinc-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-zinc-500">Ventas Pendientes</p>
            <p className="text-2xl font-bold text-nordic mt-1">{pendingCount}</p>
          </div>
          <div className="h-10 w-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
            <span className="material-icons">pending</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-zinc-200 overflow-hidden">
        <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-4 bg-zinc-50/50 border-b border-zinc-100 text-xs font-semibold text-zinc-500 uppercase tracking-wider">
          <div className="col-span-6">Detalles de la Propiedad</div>
          <div className="col-span-2">Precio</div>
          <div className="col-span-2">Estado</div>
          <div className="col-span-2 text-right">Acciones</div>
        </div>

        {properties?.map((property: Property) => (
          <div key={property.id} className="group grid grid-cols-1 md:grid-cols-12 gap-4 px-6 py-5 border-b border-zinc-100 hover:bg-zinc-50 transition-colors items-center">
            <div className="col-span-12 md:col-span-6 flex gap-4 items-center">
              <div className="relative h-20 w-28 flex-shrink-0 rounded-lg overflow-hidden bg-zinc-200">
                {property.images && property.images[0] ? (
                  <img 
                    src={property.images[0]} 
                    alt={property.title} 
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" 
                  />
                ) : (
                  <div className="h-full w-full flex items-center justify-center text-zinc-400">
                    <span className="material-icons">landscape</span>
                  </div>
                )}
              </div>
              <div>
                <h3 className="text-lg font-bold text-nordic group-hover:text-mosque transition-colors cursor-pointer">{property.title}</h3>
                <p className="text-sm text-zinc-500">{property.location}</p>
                <div className="flex items-center gap-3 mt-1.5 text-xs text-zinc-400">
                  <span className="flex items-center gap-1"><span className="material-icons text-[14px]">bed</span> {property.beds} Hab</span>
                  <span className="w-1 h-1 rounded-full bg-zinc-300"></span>
                  <span className="flex items-center gap-1"><span className="material-icons text-[14px]">bathtub</span> {property.baths} Baños</span>
                  <span className="w-1 h-1 rounded-full bg-zinc-300"></span>
                  <span>{property.area} m²</span>
                </div>
              </div>
            </div>
            <div className="col-span-6 md:col-span-2">
              <div className="text-base font-semibold text-nordic">{currencyFormatter.format(property.price)}</div>
              {property.price_per_month && (
                <div className="text-xs text-zinc-400">Mensual: {currencyFormatter.format(property.price_per_month)}</div>
              )}
            </div>
            <div className="col-span-6 md:col-span-2">
              <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${
                property.status === 'active' || !property.status
                  ? 'bg-hint-green/30 text-mosque border-mosque/10'
                  : property.status === 'pending'
                    ? 'bg-orange-100 text-orange-700 border-orange-200'
                    : 'bg-zinc-100 text-zinc-600 border-zinc-200'
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                  property.status === 'active' || !property.status
                    ? 'bg-mosque'
                    : property.status === 'pending'
                      ? 'bg-orange-500'
                      : 'bg-zinc-500'
                }`}></span>
                {property.status === 'active' || !property.status ? 'Activo' : property.status === 'pending' ? 'Pendiente' : 'Vendido'}
              </span>
            </div>
            <div className="col-span-12 md:col-span-2 flex items-center justify-end gap-2">
              <Link href={`/admin/properties/${property.id}/edit`} className="p-2 rounded-lg text-zinc-400 hover:text-mosque hover:bg-mosque/10 transition-all" title="Editar Propiedad">
                <span className="material-icons text-xl">edit</span>
              </Link>
              <button className="p-2 rounded-lg text-zinc-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all" title="Eliminar Propiedad">
                <span className="material-icons text-xl">delete_outline</span>
              </button>
            </div>
          </div>
        ))}

        <div className="bg-zinc-50 border-t border-zinc-100 py-4">
          <Pagination 
            currentPage={page} 
            totalPages={Math.ceil((count || 0) / PAGE_SIZE)} 
          />
        </div>
      </div>
    </div>
  );
}
