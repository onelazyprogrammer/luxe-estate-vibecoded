'use client';

import React from 'react';
import PropertyCard from '../PropertyCard';
import { getFeaturedProperties } from '@/lib/properties';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

export default function FeaturedCollectionsContent({
  featuredProperties,
}: {
  featuredProperties: Awaited<ReturnType<typeof getFeaturedProperties>>;
}) {
  const { t } = useLanguage();

  if (featuredProperties.length === 0) return null;

  return (
    <section className="mb-16">
      <div className="flex items-end justify-between mb-8">
        <div>
          <h2 className="text-2xl font-light text-nordic-dark">{t.featured.title}</h2>
          <p className="text-nordic-muted mt-1 text-sm">{t.featured.subtitle}</p>
        </div>
        <Link href="#" className="hidden sm:flex items-center gap-1 text-sm font-medium text-mosque hover:opacity-70 transition-opacity">
          {t.featured.viewAll} <span className="material-icons text-sm">arrow_forward</span>
        </Link>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {featuredProperties.map((property) => (
          <PropertyCard
            key={property.id}
            property={property}
            format="featured"
          />
        ))}
      </div>
    </section>
  );
}
