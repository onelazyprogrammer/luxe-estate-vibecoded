"use client";

import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default Leaflet icon not resolving correctly in Next.js
// We must run it client side.
let defaultIcon: L.Icon | null = null;
if (typeof window !== 'undefined') {
  defaultIcon = new L.Icon({
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  });
}

export default function PropertyMap({ location }: { location: string }) {
  const [mounted, setMounted] = useState(false);
  
  // We use a dummy coordinate since we don't have true lat/lng
  const position: [number, number] = [37.4419, -122.1430]; // Palo Alto coords dummy
  
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="w-full aspect-[4/3] bg-slate-100 animate-pulse rounded-lg" />;

  return (
    <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden bg-slate-100 z-0">
      <MapContainer 
        center={position} 
        zoom={13} 
        scrollWheelZoom={false} 
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {defaultIcon && (
          <Marker position={position} icon={defaultIcon}>
            <Popup>
              {location}
            </Popup>
          </Marker>
        )}
      </MapContainer>
      <a 
        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`} 
        target="_blank" 
        rel="noopener noreferrer" 
        className="absolute bottom-4 right-2 bg-white/90 text-xs font-medium px-2 py-1 rounded shadow-sm text-nordic hover:text-mosque z-[1000]"
      >
        View on Map
      </a>
    </div>
  );
}
