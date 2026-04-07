'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ReactNode } from 'react';

export default function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  const navLinks = [
    { name: 'Dashboard', href: '/admin', icon: 'dashboard' }, // Mock dashboard link
    { name: 'Propiedades', href: '/admin/properties', icon: 'apartment' },
    { name: 'Usuarios', href: '/admin/users', icon: 'group' },
    { name: 'Consultas', href: '#', icon: 'mail' }, // Mock link
  ];

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-nordic dark:text-zinc-100 font-display flex flex-col antialiased">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white dark:bg-[#152e2a] border-b border-mosque/5 dark:border-mosque/20 backdrop-blur-md bg-opacity-90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            {/* Logo & Primary Nav */}
            <div className="flex items-center gap-12">
              <Link href="/" className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
                <span className="material-symbols-outlined text-mosque text-2xl">apartment</span>
                <span className="font-bold text-xl tracking-tight text-nordic dark:text-white">LuxeEstate</span>
              </Link>
              
              <div className="hidden md:flex space-x-8 h-full">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-all ${
                        isActive
                          ? 'border-mosque text-mosque'
                          : 'border-transparent text-nordic/60 dark:text-zinc-400 hover:text-mosque hover:border-mosque/30'
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Secondary Nav / Profile */}
            <div className="flex items-center gap-5">
              <button className="text-nordic/60 dark:text-zinc-400 hover:text-mosque transition-colors">
                <span className="material-symbols-outlined text-xl">search</span>
              </button>
              <button className="text-nordic/60 dark:text-zinc-400 hover:text-mosque transition-colors relative">
                <span className="material-symbols-outlined text-xl">notifications</span>
                <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-zinc-900"></span>
              </button>
              
              <div className="flex items-center gap-3 pl-4 border-l border-zinc-200 dark:border-zinc-800">
                <div className="flex flex-col items-end hidden sm:flex">
                  <span className="text-sm font-semibold text-nordic dark:text-white">Admin User</span>
                  <span className="text-xs text-zinc-500 dark:text-zinc-400">Administrador</span>
                </div>
                <div className="h-9 w-9 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center overflow-hidden border border-zinc-200 dark:border-zinc-700 cursor-pointer">
                  <span className="material-symbols-outlined text-zinc-400 text-lg">person</span>
                </div>
                <Link
                  href="/"
                  className="ml-2 text-zinc-400 hover:text-red-500 transition-colors"
                  title="Salir del Admin"
                >
                  <span className="material-icons text-xl">logout</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {children}
      </main>

      {/* Footer (from property dashboard design) */}
      <footer className="mt-auto border-t border-zinc-200 dark:border-mosque/10 bg-white dark:bg-[#152e2a]">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-zinc-400 dark:text-zinc-500">
            © {new Date().getFullYear()} LuxeEstate Property Management. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
