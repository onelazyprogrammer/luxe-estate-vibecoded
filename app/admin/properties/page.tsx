import { createClient } from '@/lib/supabase-server';
import { Property } from '@/lib/properties';

export const dynamic = 'force-dynamic';

export default async function AdminPropertiesPage() {
  const supabase = await createClient();
  const { data: properties, error } = await supabase
    .from('properties')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    return <div className="p-4 text-red-500">Error loading properties: {error.message}</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-zinc-100">Gestión de Propiedades</h1>
        <div className="bg-zinc-100 dark:bg-zinc-800 px-4 py-2 rounded-lg text-sm font-medium text-zinc-600 dark:text-zinc-400">
          {properties?.length} Propiedades en total
        </div>
      </div>

      <div className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 dark:bg-zinc-800/50 border-b border-gray-200 dark:border-zinc-800">
                <th className="px-6 py-4 text-sm font-semibold text-gray-900 dark:text-zinc-100">Título</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-900 dark:text-zinc-100">Ubicación</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-900 dark:text-zinc-100">Precio</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-900 dark:text-zinc-100">Tipo</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-900 dark:text-zinc-100">Estado</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-900 dark:text-zinc-100 text-right">Destacado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-zinc-800">
              {properties?.map((property: Property) => (
                <tr key={property.id} className="hover:bg-gray-50 dark:hover:bg-zinc-800/30 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-zinc-100">
                    <div className="flex items-center gap-3">
                      {property.images && property.images[0] && (
                        <img 
                          src={property.images[0]} 
                          alt={property.title} 
                          className="w-10 h-10 rounded-md object-cover"
                        />
                      )}
                      {property.title}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600 dark:text-zinc-400">{property.location}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-gray-900 dark:text-zinc-100">
                    ${property.price.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      property.type === 'sale' 
                        ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300' 
                        : 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300'
                    }`}>
                      {property.type === 'sale' ? 'Venta' : 'Alquiler'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600 dark:text-zinc-400 capitalize">{property.status}</td>
                  <td className="px-6 py-4 text-right">
                    {property.is_featured ? (
                      <span className="text-yellow-500 text-lg">★</span>
                    ) : (
                      <span className="text-gray-300 dark:text-zinc-700">☆</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
