"use client";

import React from 'react';
import dynamic from 'next/dynamic';

const PropertyMap = dynamic(() => import('@/components/PropertyDetails/PropertyMap'), {
  ssr: false,
  loading: () => <div className="w-full aspect-[4/3] bg-slate-100 animate-pulse rounded-lg" />
});

export default function MapWrapper({ location }: { location: string }) {
  return <PropertyMap location={location} />;
}
