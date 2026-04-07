'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';

interface RoleSelectorProps {
  userId: string;
  currentRole: string;
}

export default function RoleSelector({ userId, currentRole }: RoleSelectorProps) {
  const [role, setRole] = useState(currentRole);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRoleChange = async (newRole: string) => {
    setIsLoading(true);
    setError(null);
    setIsOpen(false);
    setRole(newRole);

    try {
      const { error } = await supabase
        .from('user_roles')
        .update({ role: newRole })
        .eq('user_id', userId);

      if (error) throw error;
      
      console.log(`Role updated to ${newRole} for user ${userId}`);
    } catch (err: any) {
      setError('Error al actualizar rol');
      setRole(currentRole); // Revert on error
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => !isLoading && setIsOpen(!isOpen)}
        disabled={isLoading}
        className={`inline-flex items-center px-4 py-2 border border-nordic/10 dark:border-gray-600 bg-white dark:bg-gray-800 shadow-sm text-xs font-medium rounded-lg text-nordic dark:text-gray-300 hover:bg-nordic hover:text-white dark:hover:bg-primary/20 focus:outline-none transition-colors w-full md:w-auto justify-center disabled:opacity-50`}
      >
        {isLoading ? 'Actualizando...' : 'Cambiar Rol'}
        <span className="material-icons text-[16px] ml-2">
          {isOpen ? 'expand_less' : 'expand_more'}
        </span>
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-10" 
            onClick={() => setIsOpen(false)}
          ></div>
          <div className="absolute top-full right-0 mt-2 w-48 rounded-lg shadow-dropdown bg-primary ring-1 ring-black ring-opacity-5 focus:outline-none overflow-hidden z-20 origin-top-right animate-fade-in-down">
            <div className="py-1" role="menu">
              <button
                onClick={() => handleRoleChange('admin')}
                className={`group flex items-center w-full px-4 py-3 text-xs transition-colors ${
                  role === 'admin' 
                    ? 'text-white bg-white/20 font-medium' 
                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`}
                role="menuitem"
              >
                <span className="material-icons text-sm mr-3 text-white/50 group-hover:text-white">shield</span>
                Administrador
              </button>
              <button
                onClick={() => handleRoleChange('user')}
                className={`group flex items-center w-full px-4 py-3 text-xs transition-colors ${
                  role === 'user' 
                    ? 'text-white bg-white/20 font-medium' 
                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`}
                role="menuitem"
              >
                <span className="material-icons text-sm mr-3 text-white/50 group-hover:text-white">person</span>
                Usuario
              </button>
              
              <div className="border-t border-white/10 my-1"></div>
              <button
                className="group flex items-center w-full px-4 py-3 text-xs text-red-200 hover:bg-red-500/20 hover:text-red-100 transition-colors"
                role="menuitem"
              >
                <span className="material-icons text-sm mr-3 text-red-300 group-hover:text-red-100">block</span>
                Suspender Usuario
              </button>
            </div>
          </div>
        </>
      )}
      {error && (
        <div className="absolute top-full left-0 mt-1 whitespace-nowrap">
          <span className="text-[10px] text-red-500 px-1 bg-white dark:bg-gray-800 rounded shadow-sm border border-red-200 dark:border-red-900/50">
            {error}
          </span>
        </div>
      )}
    </div>
  );
}
