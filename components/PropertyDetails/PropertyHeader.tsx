'use client';

import React from 'react';
import { Property } from '@/lib/properties';
import { useLanguage } from '@/context/LanguageContext';

export default function PropertyHeader({ property }: { property: Property }) {
  const isSale = property.type === 'sale';
  const { t } = useLanguage();
  const priceDisplay = isSale 
    ? `$${property.price.toLocaleString()}` 
    : `$${property.price_per_month?.toLocaleString() || property.price.toLocaleString()}${!isSale ? t.propertyCard.perMonth : ''}`;

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-mosque/5">
      <div className="mb-4">
        <h1 className="text-4xl font-display font-light text-nordic mb-2">{priceDisplay}</h1>
        <p className="text-nordic/60 font-medium flex items-center gap-1">
          <span className="material-icons text-mosque text-sm">location_on</span>
          {property.location}
        </p>
      </div>
      
      <div className="h-px bg-slate-100 my-6"></div>
      
      <div className="flex items-center gap-4 mb-6">
        <img 
          alt="Agent Profile" 
          className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm" 
          src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
        />
        <div>
          <h3 className="font-semibold text-nordic">Sarah Jenkins</h3>
          <div className="flex items-center gap-1 text-xs text-mosque font-medium">
            <span className="material-icons text-[14px]">star</span>
            <span>{t.propertyHeader.topRatedAgent}</span>
          </div>
        </div>
        <div className="ml-auto flex gap-2">
          <button className="p-2 rounded-full bg-mosque/10 text-mosque hover:bg-mosque hover:text-white transition-colors">
            <span className="material-icons text-sm">chat</span>
          </button>
          <button className="p-2 rounded-full bg-mosque/10 text-mosque hover:bg-mosque hover:text-white transition-colors">
            <span className="material-icons text-sm">call</span>
          </button>
        </div>
      </div>
      
      <div className="space-y-3">
        <button className="w-full bg-mosque hover:bg-primary-hover text-white py-4 px-6 rounded-lg font-medium transition-all shadow-lg shadow-mosque/20 flex items-center justify-center gap-2 group">
          <span className="material-icons text-xl group-hover:scale-110 transition-transform">calendar_today</span>
          {t.propertyHeader.scheduleVisit}
        </button>
        <button className="w-full bg-transparent border border-nordic/10 hover:border-mosque text-nordic/80 hover:text-mosque py-4 px-6 rounded-lg font-medium transition-all flex items-center justify-center gap-2">
          <span className="material-icons text-xl">mail_outline</span>
          {t.propertyHeader.contactAgent}
        </button>
      </div>
    </div>
  );
}
