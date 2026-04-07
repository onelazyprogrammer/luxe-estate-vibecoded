'use client';

import Link from 'next/link';

interface AdminPaginationProps {
  currentPage: number;
  totalCount: number;
  pageSize: number;
  baseUrl: string;
}

export default function AdminPagination({
  currentPage,
  totalCount,
  pageSize,
  baseUrl,
}: AdminPaginationProps) {
  const totalPages = Math.ceil(totalCount / pageSize);
  if (totalPages <= 1) return null;

  const hasPrev = currentPage > 1;
  const hasNext = currentPage < totalPages;

  const getPageUrl = (page: number) => {
    const url = new URL(baseUrl, window.location.origin);
    url.searchParams.set('page', page.toString());
    return url.pathname + url.search;
  };

  return (
    <div className="px-6 py-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between bg-zinc-50/50 dark:bg-zinc-800/50">
      <div className="text-sm text-zinc-500 dark:text-zinc-400">
        Mostrando <span className="font-medium text-nordic dark:text-white">{(currentPage - 1) * pageSize + 1}</span> a{' '}
        <span className="font-medium text-nordic dark:text-white">
          {Math.min(currentPage * pageSize, totalCount)}
        </span>{' '}
        de <span className="font-medium text-nordic dark:text-white">{totalCount}</span> resultados
      </div>
      <div className="flex gap-2">
        <Link
          href={hasPrev ? getPageUrl(currentPage - 1) : '#'}
          className={`px-3 py-1 text-sm border border-zinc-200 dark:border-zinc-800 rounded-md text-zinc-600 dark:text-zinc-400 transition-colors ${
            !hasPrev ? 'opacity-50 cursor-not-allowed pointer-events-none' : 'hover:bg-white dark:hover:bg-zinc-800'
          }`}
        >
          Anterior
        </Link>
        <Link
          href={hasNext ? getPageUrl(currentPage + 1) : '#'}
          className={`px-3 py-1 text-sm border border-zinc-200 dark:border-zinc-800 rounded-md text-zinc-600 dark:text-zinc-400 transition-colors ${
            !hasNext ? 'opacity-50 cursor-not-allowed pointer-events-none' : 'hover:bg-white dark:hover:bg-zinc-800'
          }`}
        >
          Siguiente
        </Link>
      </div>
    </div>
  );
}
