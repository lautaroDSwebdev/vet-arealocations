'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import type { Veterinary } from '@/types';
import { VetMapPlaceholder } from '@/components/vet-map';

// Dynamic import for the map to avoid SSR issues with Leaflet
const VetMap = dynamic(
  () => import('@/components/vet-map').then((mod) => mod.VetMap),
  { 
    ssr: false,
    loading: () => <VetMapPlaceholder />
  }
);

interface MapWrapperProps {
  veterinaries: Veterinary[];
}

export function MapWrapper({ veterinaries }: MapWrapperProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return <VetMapPlaceholder />;
  }

  return <VetMap veterinaries={veterinaries} />;
}
