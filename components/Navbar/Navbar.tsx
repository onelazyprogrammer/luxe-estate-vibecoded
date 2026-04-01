"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import LanguageSelector from '../LanguageSelector/LanguageSelector';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { t } = useLanguage();
  const { user, signOut, role } = useAuth();

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <nav className="sticky top-0 z-50 bg-background-light/95 backdrop-blur-md border-b border-nordic-dark/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex-shrink-0 flex items-center gap-2 cursor-pointer transition-opacity hover:opacity-80">
            <div className="w-8 h-8 rounded-lg bg-nordic-dark flex items-center justify-center">
              <span className="material-icons text-white text-lg">apartment</span>
            </div>
            <span className="text-xl font-semibold tracking-tight text-nordic-dark">LuxeEstate</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link href="#" className="text-mosque font-medium text-sm border-b-2 border-mosque px-1 py-1">
              {t.nav.buy}
            </Link>
            <Link href="#" className="text-nordic-dark/70 hover:text-nordic-dark font-medium text-sm hover:border-b-2 hover:border-nordic-dark/20 px-1 py-1 transition-all">
              {t.nav.rent}
            </Link>
            <Link href="#" className="text-nordic-dark/70 hover:text-nordic-dark font-medium text-sm hover:border-b-2 hover:border-nordic-dark/20 px-1 py-1 transition-all">
              {t.nav.sell}
            </Link>
            <Link href="#" className="text-nordic-dark/70 hover:text-nordic-dark font-medium text-sm hover:border-b-2 hover:border-nordic-dark/20 px-1 py-1 transition-all">
              {t.nav.savedHomes}
            </Link>
            {role === 'admin' && (
              <Link 
                href="/admin/properties" 
                className="bg-red-500 hover:bg-red-600 text-white font-bold text-xs px-3 py-1.5 rounded-full shadow-sm transition-all animate-pulse"
              >
                ADMIN DASHBOARD
              </Link>
            )}
          </div>

          <div className="flex items-center space-x-6">
            <LanguageSelector />
            <button className="text-nordic-dark hover:text-mosque transition-colors">
              <span className="material-icons">search</span>
            </button>
            <button className="text-nordic-dark hover:text-mosque transition-colors relative">
              <span className="material-icons">notifications_none</span>
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-background-light"></span>
            </button>
            
            {user ? (
              <div className="flex items-center gap-3 pl-3 border-l border-nordic-dark/10 ml-2">
                <div className="w-9 h-9 rounded-full bg-gray-200 overflow-hidden ring-2 ring-nordic-dark/5 shadow-sm">
                  <img
                    alt={user.user_metadata.full_name || "Profile"}
                    className="w-full h-full object-cover"
                    src={user.user_metadata.avatar_url || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"}
                  />
                </div>
                <button
                  onClick={handleSignOut}
                  title={t.nav.signOut}
                  className="w-8 h-8 flex items-center justify-center rounded-full text-nordic-dark/60 hover:text-red-500 hover:bg-red-50 transition-all"
                >
                  <span className="material-icons text-lg">logout</span>
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="flex items-center justify-center px-5 py-2.5 bg-mosque text-white rounded-lg text-sm font-medium hover:bg-mosque/90 transition-all shadow-soft active:scale-95 ml-2"
              >
                Sign In
              </Link>
            )}

            <button
              className="md:hidden text-nordic-dark ml-4 flex items-center justify-center cursor-pointer"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <span className="material-icons">{isMobileMenuOpen ? 'close' : 'menu'}</span>
            </button>

          </div>
        </div>
      </div>

      <div className={`md:hidden border-t border-nordic-dark/5 bg-background-light overflow-hidden transition-all duration-300 ${isMobileMenuOpen ? 'h-auto py-2' : 'h-0'}`}>
        <div className="px-4 space-y-1">
          <Link href="#" className="block px-3 py-2 rounded-md text-base font-medium text-mosque bg-mosque/10">{t.nav.buy}</Link>
          <Link href="#" className="block px-3 py-2 rounded-md text-base font-medium text-nordic-dark hover:bg-black/5">{t.nav.rent}</Link>
          <Link href="#" className="block px-3 py-2 rounded-md text-base font-medium text-nordic-dark hover:bg-black/5">{t.nav.sell}</Link>
          <Link href="#" className="block px-3 py-2 rounded-md text-base font-medium text-nordic-dark hover:bg-black/5">{t.nav.savedHomes}</Link>
          {role === 'admin' && (
            <Link href="/admin/properties" className="block px-3 py-2 rounded-md text-base font-bold bg-red-500 text-white shadow-sm mt-2">ADMIN DASHBOARD</Link>
          )}
        </div>
      </div>
    </nav>
  );
}
