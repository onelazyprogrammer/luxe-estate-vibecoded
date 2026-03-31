'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
}

export default function Pagination({ currentPage, totalPages }: PaginationProps) {
  const { t } = useLanguage();
  if (totalPages <= 1) return null;

  const isFirst = currentPage === 1;
  const isLast = currentPage === totalPages;

  const prevPage = currentPage - 1;
  const nextPage = currentPage + 1;

  // Build an array of page numbers to display (max 5 pages around current)
  const getPageNumbers = () => {
    const delta = 2;
    const range: (number | 'ellipsis')[] = [];
    const left = Math.max(2, currentPage - delta);
    const right = Math.min(totalPages - 1, currentPage + delta);

    range.push(1);
    if (left > 2) range.push('ellipsis');
    for (let i = left; i <= right; i++) range.push(i);
    if (right < totalPages - 1) range.push('ellipsis');
    if (totalPages > 1) range.push(totalPages);

    return range;
  };

  const pageNumbers = getPageNumbers();

  return (
    <div className="mt-12 flex items-center justify-center gap-2">
      {/* Previous */}
      {isFirst ? (
        <span className="pagination-btn opacity-40 cursor-not-allowed">
          ← {t.pagination.prev}
        </span>
      ) : (
        <Link href={`?page=${prevPage}`} className="pagination-btn">
          ← {t.pagination.prev}
        </Link>
      )}

      {/* Page numbers */}
      <div className="flex items-center gap-1">
        {pageNumbers.map((page, idx) =>
          page === 'ellipsis' ? (
            <span key={`ellipsis-${idx}`} className="w-9 text-center text-nordic-muted">
              …
            </span>
          ) : (
            <Link
              key={page}
              href={`?page=${page}`}
              className={`w-9 h-9 flex items-center justify-center rounded-lg text-sm font-medium transition-all ${
                page === currentPage
                  ? 'bg-mosque text-white shadow-sm'
                  : 'bg-white text-nordic-dark border border-nordic-dark/10 hover:border-mosque hover:text-mosque'
              }`}
            >
              {page}
            </Link>
          ),
        )}
      </div>

      {/* Next */}
      {isLast ? (
        <span className="pagination-btn opacity-40 cursor-not-allowed">
          {t.pagination.next} →
        </span>
      ) : (
        <Link href={`?page=${nextPage}`} className="pagination-btn">
          {t.pagination.next} →
        </Link>
      )}
    </div>
  );
}
