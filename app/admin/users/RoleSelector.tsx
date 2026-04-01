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
  const [error, setError] = useState<string | null>(null);

  const handleRoleChange = async (newRole: string) => {
    setIsLoading(true);
    setError(null);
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
    <div className="flex flex-col gap-1">
      <select
        value={role}
        onChange={(e) => handleRoleChange(e.target.value)}
        disabled={isLoading}
        className={`text-xs font-semibold px-3 py-1.5 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none transition-all disabled:opacity-50 ${
          role === 'admin' 
            ? 'bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800' 
            : 'bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800'
        }`}
      >
        <option value="user">Usuario</option>
        <option value="admin">Admin</option>
      </select>
      {error && <span className="text-[10px] text-red-500 px-1">{error}</span>}
    </div>
  );
}
