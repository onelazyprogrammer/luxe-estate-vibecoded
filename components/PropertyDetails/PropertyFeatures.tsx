import React from 'react';
import { Property } from '@/lib/properties';

export default function PropertyFeatures({ property }: { property: Property }) {
  return (
    <>
      <div className="bg-white p-8 rounded-xl shadow-sm border border-mosque/5">
        <h2 className="text-lg font-semibold mb-6 text-nordic">Property Features</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="flex flex-col items-center justify-center p-4 bg-mosque/5 rounded-lg border border-mosque/10">
            <span className="material-icons text-mosque text-2xl mb-2">square_foot</span>
            <span className="text-xl font-bold text-nordic">{property.area}</span>
            <span className="text-xs uppercase tracking-wider text-nordic/50">Square Meters</span>
          </div>
          <div className="flex flex-col items-center justify-center p-4 bg-mosque/5 rounded-lg border border-mosque/10">
            <span className="material-icons text-mosque text-2xl mb-2">bed</span>
            <span className="text-xl font-bold text-nordic">{property.beds}</span>
            <span className="text-xs uppercase tracking-wider text-nordic/50">Bedrooms</span>
          </div>
          <div className="flex flex-col items-center justify-center p-4 bg-mosque/5 rounded-lg border border-mosque/10">
            <span className="material-icons text-mosque text-2xl mb-2">shower</span>
            <span className="text-xl font-bold text-nordic">{property.baths}</span>
            <span className="text-xs uppercase tracking-wider text-nordic/50">Bathrooms</span>
          </div>
          <div className="flex flex-col items-center justify-center p-4 bg-mosque/5 rounded-lg border border-mosque/10">
            <span className="material-icons text-mosque text-2xl mb-2">directions_car</span>
            <span className="text-xl font-bold text-nordic">2</span>
            <span className="text-xs uppercase tracking-wider text-nordic/50">Garage</span>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-xl shadow-sm border border-mosque/5">
        <h2 className="text-lg font-semibold mb-4 text-nordic">About this home</h2>
        <div className="prose prose-slate max-w-none text-nordic/70 leading-relaxed">
          <p className="mb-4">
            Experience modern luxury in {property.location}. Designed with an emphasis on indoor-outdoor living, the residence features floor-to-ceiling glass walls that flood the interiors with natural light.
          </p>
          <p>
            The open-concept kitchen is equipped with top-of-the-line appliances and custom cabinetry, perfect for culinary enthusiasts. Retreat to the primary suite, a sanctuary of relaxation with a spa-inspired bath and private balcony.
          </p>
        </div>
        <button className="mt-4 text-mosque font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
          Read more
          <span className="material-icons text-sm">arrow_forward</span>
        </button>
      </div>

      <div className="bg-white p-8 rounded-xl shadow-sm border border-mosque/5">
        <h2 className="text-lg font-semibold mb-6 text-nordic">Amenities</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
          <div className="flex items-center gap-3 text-nordic/70">
            <span className="material-icons text-mosque/60 text-sm">check_circle</span>
            <span>Smart Home System</span>
          </div>
          <div className="flex items-center gap-3 text-nordic/70">
            <span className="material-icons text-mosque/60 text-sm">check_circle</span>
            <span>Swimming Pool</span>
          </div>
          <div className="flex items-center gap-3 text-nordic/70">
            <span className="material-icons text-mosque/60 text-sm">check_circle</span>
            <span>Central Heating &amp; Cooling</span>
          </div>
          <div className="flex items-center gap-3 text-nordic/70">
            <span className="material-icons text-mosque/60 text-sm">check_circle</span>
            <span>Electric Vehicle Charging</span>
          </div>
          <div className="flex items-center gap-3 text-nordic/70">
            <span className="material-icons text-mosque/60 text-sm">check_circle</span>
            <span>Private Gym</span>
          </div>
          <div className="flex items-center gap-3 text-nordic/70">
            <span className="material-icons text-mosque/60 text-sm">check_circle</span>
            <span>Wine Cellar</span>
          </div>
        </div>
      </div>
    </>
  );
}
