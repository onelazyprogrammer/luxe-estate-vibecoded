import { createClient } from '@/lib/supabase-server';
import RoleSelector from './RoleSelector';

export const dynamic = 'force-dynamic';

export default async function AdminUsersPage() {
  const supabase = await createClient();
  
  // Fetch profiles joined with roles
  const { data: users, error } = await supabase
    .from('profiles')
    .select(`
      id,
      email,
      full_name,
      avatar_url,
      user_roles (
        role
      )
    `)
    .order('full_name', { ascending: true });

  if (error) {
    return <div className="p-4 text-red-500">Error loading users: {error.message}</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-zinc-100">Gestión de Usuarios</h1>
        <div className="bg-zinc-100 dark:bg-zinc-800 px-4 py-2 rounded-lg text-sm font-medium text-zinc-600 dark:text-zinc-400">
          {users?.length} Usuarios en total
        </div>
      </div>

      <div className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 dark:bg-zinc-800/50 border-b border-gray-200 dark:border-zinc-800">
                <th className="px-6 py-4 text-sm font-semibold text-gray-900 dark:text-zinc-100">Usuario</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-900 dark:text-zinc-100">Email</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-900 dark:text-zinc-100">Rol</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-900 dark:text-zinc-100 text-right">ID</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-zinc-800">
              {users?.map((user: any) => (
                <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-zinc-800/30 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-zinc-100">
                    <div className="flex items-center gap-3">
                      <img 
                        src={user.avatar_url || 'https://www.gravatar.com/avatar/00000000000000000000000000000000?d=mp&f=y'} 
                        alt={user.full_name || 'User'} 
                        className="w-10 h-10 rounded-full object-cover border-2 border-zinc-100 dark:border-zinc-700"
                      />
                      <div className="flex flex-col">
                        <span>{user.full_name || 'Usuario'}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600 dark:text-zinc-400">{user.email}</td>
                  <td className="px-6 py-4">
                    <RoleSelector 
                      userId={user.id} 
                      currentRole={
                        Array.isArray(user.user_roles) 
                          ? (user.user_roles[0]?.role || 'user') 
                          : (user.user_roles?.role || 'user')
                      } 
                    />
                  </td>
                  <td className="px-6 py-4 text-right font-mono text-[10px] text-gray-400">
                    {user.id}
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
