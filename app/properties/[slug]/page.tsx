import React from 'react';
import { notFound } from 'next/navigation';
import { getPropertyBySlug } from '@/lib/properties';
import Navbar from '@/components/Navbar';
import PropertyGallery from '@/components/PropertyDetails/PropertyGallery';
import PropertyHeader from '@/components/PropertyDetails/PropertyHeader';
import PropertyFeatures from '@/components/PropertyDetails/PropertyFeatures';
import EstimatedPayment from '@/components/PropertyDetails/EstimatedPayment';
import MapWrapper from '@/components/PropertyDetails/MapWrapper';

export const revalidate = 60; // ISR revalidation every 60 seconds

interface PropertyPageProps {
  params: Promise<{ slug: string }>;
}

export default async function PropertyPage({ params }: PropertyPageProps) {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  // Ensure images array has at least one image
  const images = property.images && property.images.length > 0 
    ? property.images 
    : [property.image];

  return (
    <div className="bg-clear-day text-nordic selection:bg-mosque/20 min-h-screen pb-20">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
          
          <div className="lg:col-span-8 space-y-4">
            <PropertyGallery images={images} status={property.status} type={property.type} title={property.title} />
          </div>

          <div className="lg:col-span-4 relative">
            <div className="sticky top-28 space-y-6">
              <PropertyHeader property={property} />
              
              <div className="bg-white p-2 rounded-xl shadow-sm border border-mosque/5">
                <MapWrapper location={property.location} />
              </div>
            </div>
          </div>

        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-8">
            <PropertyFeatures property={property} />
            <EstimatedPayment property={property} />
          </div>
        </div>
      </main>
    </div>
  );
}
