'use client';

import { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useVetFinderStore } from '@/store';
import type { Veterinary } from '@/types';
import { Star, MapPin } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

// Fix for default marker icons in Leaflet with Next.js
const createIcon = (isActive: boolean) => {
  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div class="relative">
        <div class="flex h-10 w-10 items-center justify-center rounded-full ${
          isActive ? 'bg-primary scale-125' : 'bg-primary/90'
        } shadow-lg transition-all duration-200">
          <svg class="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
        </div>
        <div class="absolute -bottom-1 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 ${
          isActive ? 'bg-primary' : 'bg-primary/90'
        }"></div>
      </div>
    `,
    iconSize: [40, 48],
    iconAnchor: [20, 48],
    popupAnchor: [0, -48],
  });
};

function MapUpdater({ vets }: { vets: Veterinary[] }) {
  const map = useMap();
  const { setMapCenter, setMapZoom } = useVetFinderStore();
  const initialFitDone = useRef(false);

  useEffect(() => {
    if (vets.length > 0 && !initialFitDone.current) {
      const bounds = L.latLngBounds(vets.map((v) => [v.coordinates.lat, v.coordinates.lng]));
      map.fitBounds(bounds, { padding: [50, 50] });
      initialFitDone.current = true;
    }
  }, [vets, map]);

  useEffect(() => {
    const handleMoveEnd = () => {
      const center = map.getCenter();
      const zoom = map.getZoom();
      setMapCenter({ lat: center.lat, lng: center.lng });
      setMapZoom(zoom);
    };

    map.on('moveend', handleMoveEnd);
    return () => {
      map.off('moveend', handleMoveEnd);
    };
  }, [map, setMapCenter, setMapZoom]);

  return null;
}

function VetMarker({ vet }: { vet: Veterinary }) {
  const { hoveredVeterinaryId, activeVeterinaryId, setActiveVeterinaryId } = useVetFinderStore();
  const markerRef = useRef<L.Marker>(null);
  
  const isActive = hoveredVeterinaryId === vet.id || activeVeterinaryId === vet.id;

  useEffect(() => {
    if (isActive && markerRef.current) {
      markerRef.current.openPopup();
    }
  }, [isActive]);

  return (
    <Marker
      ref={markerRef}
      position={[vet.coordinates.lat, vet.coordinates.lng]}
      icon={createIcon(isActive)}
      eventHandlers={{
        click: () => setActiveVeterinaryId(vet.id),
      }}
    >
      <Popup>
        <div className="min-w-[200px] p-1">
          <h3 className="font-semibold text-foreground">{vet.name}</h3>
          <div className="mt-1 flex items-center gap-1 text-sm">
            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
            <span>{vet.rating.toFixed(1)}</span>
            <span className="text-muted-foreground">({vet.reviewCount})</span>
          </div>
          <div className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin className="h-3 w-3" />
            <span>{vet.neighborhood}</span>
          </div>
          <Button asChild size="sm" className="mt-2 w-full">
            <Link href={`/veterinary/${vet.id}`}>View Details</Link>
          </Button>
        </div>
      </Popup>
    </Marker>
  );
}

interface VetMapProps {
  veterinaries: Veterinary[];
}

export function VetMap({ veterinaries }: VetMapProps) {
  const { mapCenter, mapZoom } = useVetFinderStore();
  const [mapKey] = useState(() => `map-${Date.now()}`);

  return (
    <div className="h-full w-full">
      {/* <MapContainer
        key={mapKey}
        center={[mapCenter.lat, mapCenter.lng]}
        zoom={mapZoom}
        className="h-full w-full rounded-lg"
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapUpdater vets={veterinaries} />
        {veterinaries.map((vet) => (
          <VetMarker key={vet.id} vet={vet} />
        ))}
      </MapContainer> */}
    </div>
  );
}

// Placeholder for SSR
export function VetMapPlaceholder() {
  return (
    <div className="flex h-full w-full items-center justify-center rounded-lg bg-muted">
      <div className="text-center">
        <MapPin className="mx-auto h-12 w-12 text-muted-foreground" />
        <p className="mt-2 text-sm text-muted-foreground">Loading map...</p>
      </div>
    </div>
  );
}
