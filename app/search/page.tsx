'use client';

import { useState, useCallback } from 'react';
import { Header } from '@/components/layout';
import { SearchFilters, SearchResults } from '@/components/filter';
import { MapWrapper } from '@/components/map-wrapper';
import type { Veterinary } from '@/types';

export default function SearchPage() {
  const [veterinaries, setVeterinaries] = useState<Veterinary[]>([]);

  const handleResultsLoaded = useCallback((vets: Veterinary[]) => {
    setVeterinaries(vets);
  }, []);

  return (
    <div className="flex h-screen flex-col">
      <Header />
      <SearchFilters />
      
      {/* Split View Container */}
      <div className="flex flex-1 overflow-hidden">
        {/* Map Section - Left Side */}
        <div className="hidden h-full w-1/2 lg:block">
          <MapWrapper veterinaries={veterinaries} />
        </div>

        {/* Results Section - Right Side */}
        <div className="flex-1 overflow-hidden border-l border-border lg:w-1/2">
          <SearchResults onResultsLoaded={handleResultsLoaded} />
        </div>
      </div>
    </div>
  );
}
