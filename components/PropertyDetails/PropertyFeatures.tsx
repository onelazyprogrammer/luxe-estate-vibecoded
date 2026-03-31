'use client';

import React from 'react';
import { Property } from '@/lib/properties';
import { useLanguage } from '@/context/LanguageContext';

export default function PropertyFeatures({ property }: { property: Property }) {
  const { t } = useLanguage();
  return (
    <>
      <div className="bg-white p-8 rounded-xl shadow-sm border border-mosque/5">
        <h2 className="text-lg font-semibold mb-6 text-nordic">{t.propertyFeatures.title}</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="flex flex-col items-center justify-center p-4 bg-mosque/5 rounded-lg border border-mosque/10">
            <span className="material-icons text-mosque text-2xl mb-2">square_foot</span>
            <span className="text-xl font-bold text-nordic">{property.area}</span>
            <span className="text-xs uppercase tracking-wider text-nordic/50">{t.propertyFeatures.squareMeters}</span>
          </div>
          <div className="flex flex-col items-center justify-center p-4 bg-mosque/5 rounded-lg border border-mosque/10">
            <span className="material-icons text-mosque text-2xl mb-2">bed</span>
            <span className="text-xl font-bold text-nordic">{property.beds}</span>
            <span className="text-xs uppercase tracking-wider text-nordic/50">{t.propertyFeatures.bedrooms}</span>
          </div>
          <div className="flex flex-col items-center justify-center p-4 bg-mosque/5 rounded-lg border border-mosque/10">
            <span className="material-icons text-mosque text-2xl mb-2">shower</span>
            <span className="text-xl font-bold text-nordic">{property.baths}</span>
            <span className="text-xs uppercase tracking-wider text-nordic/50">{t.propertyFeatures.bathrooms}</span>
          </div>
          <div className="flex flex-col items-center justify-center p-4 bg-mosque/5 rounded-lg border border-mosque/10">
            <span className="material-icons text-mosque text-2xl mb-2">directions_car</span>
            <span className="text-xl font-bold text-nordic">2</span>
            <span className="text-xs uppercase tracking-wider text-nordic/50">{t.propertyFeatures.garage}</span>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-xl shadow-sm border border-mosque/5">
        <h2 className="text-lg font-semibold mb-4 text-nordic">{t.propertyFeatures.aboutHome}</h2>
        <div className="prose prose-slate max-w-none text-nordic/70 leading-relaxed">
          <p className="mb-4">
            {t.propertyFeatures.description1(property.location)}
          </p>
          <p>
            {t.propertyFeatures.description2}
          </p>
        </div>
        <button className="mt-4 text-mosque font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
          {t.propertyFeatures.readMore}
          <span className="material-icons text-sm">arrow_forward</span>
        </button>
      </div>

      <div className="bg-white p-8 rounded-xl shadow-sm border border-mosque/5">
        <h2 className="text-lg font-semibold mb-6 text-nordic">{t.propertyFeatures.amenities}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
          <div className="flex items-center gap-3 text-nordic/70">
            <span className="material-icons text-mosque/60 text-sm">check_circle</span>
            <span>{t.propertyFeatures.smartHome}</span>
          </div>
          <div className="flex items-center gap-3 text-nordic/70">
            <span className="material-icons text-mosque/60 text-sm">check_circle</span>
            <span>{t.propertyFeatures.swimmingPool}</span>
          </div>
          <div className="flex items-center gap-3 text-nordic/70">
            <span className="material-icons text-mosque/60 text-sm">check_circle</span>
            <span>{t.propertyFeatures.centralHVAC}</span>
          </div>
          <div className="flex items-center gap-3 text-nordic/70">
            <span className="material-icons text-mosque/60 text-sm">check_circle</span>
            <span>{t.propertyFeatures.evCharging}</span>
          </div>
          <div className="flex items-center gap-3 text-nordic/70">
            <span className="material-icons text-mosque/60 text-sm">check_circle</span>
            <span>{t.propertyFeatures.privateGym}</span>
          </div>
          <div className="flex items-center gap-3 text-nordic/70">
            <span className="material-icons text-mosque/60 text-sm">check_circle</span>
            <span>{t.propertyFeatures.wineCellar}</span>
          </div>
        </div>
      </div>
    </>
  );
}
