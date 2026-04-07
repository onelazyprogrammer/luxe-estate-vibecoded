'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ReactNode, useState, useRef, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';

export default function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { user, signOut } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinks = [
    { name: 'Dashboard', href: '/admin', icon: 'dashboard' },
    { name: 'Propiedades', href: '/admin/properties', icon: 'apartment' },
    { name: 'Usuarios', href: '/admin/users', icon: 'group' },
    { name: 'Consultas', href: '#', icon: 'mail' },
  ];

  return (
    <div className="min-h-screen bg-background-light text-nordic font-display flex flex-col antialiased">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white border-b border-mosque/5 backdrop-blur-md bg-opacity-90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            {/* Logo & Primary Nav */}
            <div className="flex items-center gap-12">
              <Link href="/" className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
                <span className="material-symbols-outlined text-mosque text-2xl">apartment</span>
                <span className="font-bold text-xl tracking-tight text-nordic">LuxeEstate</span>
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
                          ? 'border-mosque text-mosque border-b-2'
                          : 'border-transparent text-nordic/60 hover:text-mosque hover:border-mosque/30'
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
              <button className="text-nordic/60 hover:text-mosque transition-colors">
                <span className="material-symbols-outlined text-xl">search</span>
              </button>
              <button className="text-nordic/60 hover:text-mosque transition-colors relative">
                <span className="material-symbols-outlined text-xl">notifications</span>
                <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
              </button>
              
              <div className="relative flex items-center gap-3 pl-4 border-l border-zinc-200" ref={menuRef}>
                <button 
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="flex items-center gap-3 focus:outline-none group"
                >
                  <div className="flex flex-col items-end hidden sm:flex">
                    <span className="text-sm font-semibold text-nordic group-hover:text-mosque transition-colors">
                      {user?.user_metadata?.full_name || user?.email || 'Admin User'}
                    </span>
                    <span className="text-xs text-zinc-500">Administrador</span>
                  </div>
                  <div className="h-9 w-9 rounded-full bg-zinc-100 flex items-center justify-center overflow-hidden border border-zinc-200 cursor-pointer group-hover:border-mosque/40 transition-all">
                    {user?.user_metadata?.avatar_url ? (
                      <img src={user.user_metadata.avatar_url} alt="Avatar" className="h-full w-full object-cover" />
                    ) : (
                      <span className="material-symbols-outlined text-zinc-400 text-lg group-hover:text-mosque">person</span>
                    )}
                  </div>
                  <span className={`material-symbols-outlined text-zinc-400 text-sm transition-transform ${isMenuOpen ? 'rotate-180' : ''}`}>
                    expand_more
                  </span>
                </button>

                {/* Dropdown Menu */}
                {isMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-mosque/5 rounded-xl shadow-xl overflow-hidden z-50 transition-all duration-200 ease-out transform origin-top-right">
                    <div className="p-2">
                      <div className="px-3 py-2 border-b border-zinc-50 mb-1 sm:hidden">
                        <p className="text-sm font-semibold text-nordic truncate">
                          {user?.user_metadata?.full_name || user?.email || 'Admin User'}
                        </p>
                        <p className="text-xs text-zinc-500">Administrador</p>
                      </div>
                      
                      <Link 
                        href="/admin/profile" 
                        className="flex items-center gap-2 px-3 py-2 text-sm text-nordic hover:bg-zinc-50 rounded-lg transition-colors"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <span className="material-symbols-outlined text-lg">person</span>
                        Mi Perfil
                      </Link>
                      
                      <Link 
                        href="/admin/settings" 
                        className="flex items-center gap-2 px-3 py-2 text-sm text-nordic hover:bg-zinc-50 rounded-lg transition-colors"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <span className="material-symbols-outlined text-lg">settings</span>
                        Configuración
                      </Link>

                      <div className="h-px bg-zinc-100 my-1"></div>
                      
                      <button
                        onClick={() => {
                          setIsMenuOpen(false);
                          signOut();
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <span className="material-symbols-outlined text-lg">logout</span>
                        Cerrar sesión
                      </button>
                    </div>
                  </div>
                )}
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
      <footer className="mt-auto border-t border-zinc-200 bg-white">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-zinc-400">
            © {new Date().getFullYear()} LuxeEstate Property Management. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
