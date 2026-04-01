import Link from 'next/link';
import { ReactNode } from 'react';

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-zinc-950">
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-zinc-900 border-r border-gray-200 dark:border-zinc-800 shadow-sm">
        <div className="p-6">
          <h2 className="text-xl font-bold text-gray-800 dark:text-zinc-100 italic">Luxe State Admin</h2>
        </div>
        <nav className="mt-6 px-4 space-y-2">
          <Link
            href="/admin/properties"
            className="flex items-center px-4 py-3 text-gray-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors group"
          >
            <span className="font-medium">Propiedades</span>
          </Link>
          <Link
            href="/admin/users"
            className="flex items-center px-4 py-3 text-gray-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors group"
          >
            <span className="font-medium">Usuarios</span>
          </Link>
          <Link
            href="/"
            className="flex items-center px-4 py-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-lg transition-colors mt-auto"
          >
            <span className="font-medium">Salir del Admin</span>
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-auto">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
