import { createClient } from '@/lib/supabase-server';
import RoleSelector from './RoleSelector';
import AdminPagination from '../components/AdminPagination';

export const dynamic = 'force-dynamic';

const PAGE_SIZE = 10;

// Helper function for deterministic pseudo-random numbers based on a string seed
function getStableRandom(seed: string, min: number, max: number): number {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    const char = seed.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  const positiveHash = Math.abs(hash);
  return min + (positiveHash % (max - min + 1));
}

interface Props {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function AdminUsersPage({ searchParams }: Props) {
  const supabase = await createClient();
  const params = await searchParams;
  const page = parseInt(params.page as string) || 1;
  const from = (page - 1) * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;
  
  // Fetch profiles joined with roles with pagination
  const { data: users, error, count } = await supabase
    .from('profiles')
    .select(`
      id,
      email,
      full_name,
      avatar_url,
      user_roles (
        role
      )
    `, { count: 'exact' })
    .order('full_name', { ascending: true })
    .range(from, to);

  if (error) {
    return <div className="p-4 text-red-500">Error loading users: {error.message}</div>;
  }

  return (
    <div className="flex flex-col min-h-full">
      <header className="w-full pb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-nordic dark:text-white">Directorio de Usuarios</h1>
            <p className="text-nordic/60 dark:text-zinc-400 mt-1 text-sm">Administra el acceso y roles de los integrantes de tu equipo.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <div className="relative group w-full md:w-80">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="material-icons text-nordic/40 group-focus-within:text-mosque text-xl">search</span>
              </div>
              <input 
                className="block w-full pl-10 pr-3 py-2.5 border-none rounded-lg bg-white dark:bg-zinc-800 text-nordic dark:text-white shadow-soft placeholder-nordic/30 focus:ring-2 focus:ring-mosque focus:bg-white transition-all text-sm" 
                placeholder="Buscar por nombre, email..." 
                type="text"
              />
            </div>
            <button className="inline-flex items-center justify-center px-4 py-2.5 border border-mosque text-sm font-medium rounded-lg text-mosque bg-transparent hover:bg-mosque/5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-mosque transition-colors whitespace-nowrap">
              <span className="material-icons text-lg mr-2">add</span>
              Añadir Usuario
            </button>
          </div>
        </div>
        <div className="mt-8 flex gap-6 border-b border-nordic/10 overflow-x-auto hide-scroll">
          <button className="pb-3 text-sm font-semibold text-mosque border-b-2 border-mosque">Todos</button>
          <button className="pb-3 text-sm font-medium text-nordic/60 dark:text-zinc-400 hover:text-nordic transition-colors">Agentes</button>
          <button className="pb-3 text-sm font-medium text-nordic/60 dark:text-zinc-400 hover:text-nordic transition-colors">Brokers</button>
          <button className="pb-3 text-sm font-medium text-nordic/60 dark:text-zinc-400 hover:text-nordic transition-colors">Admins</button>
        </div>
      </header>

      <main className="flex-grow w-full pb-12 space-y-4">
        <div className="hidden md:grid grid-cols-12 gap-4 px-6 text-xs font-semibold uppercase tracking-wider text-nordic/50 dark:text-zinc-500 mb-2">
          <div className="col-span-4">Detalles del Usuario</div>
          <div className="col-span-3">Rol & Estado</div>
          <div className="col-span-3">Desempeño (Simulado)</div>
          <div className="col-span-2 text-right">Acciones</div>
        </div>

        {users?.map((user: any) => {
          const role = Array.isArray(user.user_roles) 
            ? (user.user_roles[0]?.role || 'user') 
            : (user.user_roles?.role || 'user');
          
          // Seeded values for performance
          const propertiesCount = getStableRandom(user.id, 5, 25);
          const salesYTD = (getStableRandom(user.id, 10, 50) / 10).toFixed(1);

          return (
            <div 
              key={user.id} 
              className={`user-card group relative bg-white dark:bg-zinc-900 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-zinc-800 hover:shadow-soft flex flex-col md:grid md:grid-cols-12 gap-4 items-center transition-all ${
                role === 'admin' ? 'bg-active-green/30 dark:bg-mosque/10' : ''
              }`}
            >
              <div className="col-span-12 md:col-span-4 flex items-center w-full">
                <div className="relative flex-shrink-0">
                  <img 
                    src={user.avatar_url || 'https://www.gravatar.com/avatar/00000000000000000000000000000000?d=mp&f=y'} 
                    alt={user.full_name || 'User'} 
                    className="h-12 w-12 rounded-full object-cover border-2 border-white dark:border-zinc-700" 
                  />
                  <span className="absolute bottom-0 right-0 block h-3 w-3 rounded-full bg-green-400 ring-2 ring-white"></span>
                </div>
                <div className="ml-4 overflow-hidden">
                  <div className="text-sm font-bold text-nordic dark:text-zinc-100 truncate">{user.full_name || 'Sin nombre'}</div>
                  <div className="text-xs text-nordic/70 dark:text-zinc-400 truncate">{user.email}</div>
                  <div className="mt-1 text-[10px] px-2 py-0.5 inline-block bg-zinc-100 dark:bg-zinc-800 rounded text-nordic/60 dark:text-zinc-500">
                    ID: #{user.id.slice(0, 8).toUpperCase()}
                  </div>
                </div>
              </div>
              <div className="col-span-12 md:col-span-3 w-full flex items-center justify-between md:justify-start gap-4">
                <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium ${
                  role === 'admin' 
                    ? 'bg-mosque text-white' 
                    : 'bg-mosque/10 text-mosque'
                }`}>
                  {role === 'admin' ? 'Administrador' : 'Agente'}
                </span>
                <div className="flex items-center text-xs text-nordic/60 dark:text-zinc-400">
                  <span className="material-icons text-[14px] mr-1 text-mosque">check_circle</span>
                  Activo
                </div>
              </div>
              <div className="col-span-12 md:col-span-3 w-full grid grid-cols-2 gap-4">
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-nordic/50 dark:text-zinc-500">Propiedades</div>
                  <div className="text-sm font-semibold text-nordic dark:text-zinc-100">
                    {propertiesCount}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-nordic/50 dark:text-zinc-500">Ventas (YTD)</div>
                  <div className="text-sm font-semibold text-nordic dark:text-zinc-100">
                    ${salesYTD}M
                  </div>
                </div>
              </div>
              <div className="col-span-12 md:col-span-2 w-full flex justify-end">
                <RoleSelector 
                  userId={user.id} 
                  currentRole={role} 
                />
              </div>
            </div>
          );
        })}
      </main>

      <AdminPagination 
        currentPage={page} 
        totalCount={count || 0} 
        pageSize={PAGE_SIZE} 
        baseUrl="/admin/users" 
      />
    </div>
  );
}
