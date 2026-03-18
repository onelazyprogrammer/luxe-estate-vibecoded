import React from 'react';
import PropertyCard from '../PropertyCard';
import { Property } from '@/lib/properties';

interface NewInMarketProps {
  properties: Property[];
}

export default function NewInMarket({ properties }: NewInMarketProps) {
  return (
    <section>
      <div className="flex items-end justify-between mb-8">
        <div>
          <h2 className="text-2xl font-light text-nordic-dark">New in Market</h2>
          <p className="text-nordic-muted mt-1 text-sm">Fresh opportunities added this week.</p>
        </div>
        <div className="hidden md:flex bg-white p-1 rounded-lg">
          <button className="px-4 py-1.5 rounded-md text-sm font-medium bg-nordic-dark text-white shadow-sm">
            All
          </button>
          <button className="px-4 py-1.5 rounded-md text-sm font-medium text-nordic-muted hover:text-nordic-dark">
            Buy
          </button>
          <button className="px-4 py-1.5 rounded-md text-sm font-medium text-nordic-muted hover:text-nordic-dark">
            Rent
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {properties.map((property) => {
          // Map DB shape to the PropertyCard property format
          const cardProperty = {
            id: property.id,
            title: property.title,
            location: property.location,
            price: property.price,
            pricePerMonth: property.price_per_month ?? undefined,
            type: property.type,
            status: property.status ?? undefined,
            image: property.image,
            beds: property.beds,
            baths: property.baths,
            area: property.area,
            isFeatured: property.is_featured,
          };

          return (
            <PropertyCard
              key={property.id}
              property={cardProperty}
              format="standard"
            />
          );
        })}
      </div>
    </section>
  );
}
