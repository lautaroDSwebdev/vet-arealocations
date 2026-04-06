import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { SearchFilters, AnimalType, ServiceType, Coordinates } from '@/types';

interface VetFinderState {
  // Search filters
  filters: SearchFilters;
  setLocation: (location: string) => void;
  setServices: (services: ServiceType[]) => void;
  setAnimalTypes: (animalTypes: AnimalType[]) => void;
  setSortBy: (sortBy: SearchFilters['sortBy']) => void;
  resetFilters: () => void;

  // Map state
  mapCenter: Coordinates;
  mapZoom: number;
  setMapCenter: (center: Coordinates) => void;
  setMapZoom: (zoom: number) => void;

  // Active/hover state for map-list synchronization
  activeVeterinaryId: string | null;
  hoveredVeterinaryId: string | null;
  setActiveVeterinaryId: (id: string | null) => void;
  setHoveredVeterinaryId: (id: string | null) => void;

  // Search state
  hasSearched: boolean;
  setHasSearched: (hasSearched: boolean) => void;
}

const defaultFilters: SearchFilters = {
  location: '',
  services: [],
  animalTypes: [],
  sortBy: 'rating',
};

const defaultMapCenter: Coordinates = {
  lat: 19.4326,
  lng: -99.1332,
};

export const useVetFinderStore = create<VetFinderState>()(
  persist(
    (set) => ({
      // Filters
      filters: defaultFilters,
      setLocation: (location) =>
        set((state) => ({ filters: { ...state.filters, location } })),
      setServices: (services) =>
        set((state) => ({ filters: { ...state.filters, services } })),
      setAnimalTypes: (animalTypes) =>
        set((state) => ({ filters: { ...state.filters, animalTypes } })),
      setSortBy: (sortBy) =>
        set((state) => ({ filters: { ...state.filters, sortBy } })),
      resetFilters: () => set({ filters: defaultFilters }),

      // Map
      mapCenter: defaultMapCenter,
      mapZoom: 13,
      setMapCenter: (mapCenter) => set({ mapCenter }),
      setMapZoom: (mapZoom) => set({ mapZoom }),

      // Active/hover
      activeVeterinaryId: null,
      hoveredVeterinaryId: null,
      setActiveVeterinaryId: (activeVeterinaryId) => set({ activeVeterinaryId }),
      setHoveredVeterinaryId: (hoveredVeterinaryId) => set({ hoveredVeterinaryId }),

      // Search state
      hasSearched: false,
      setHasSearched: (hasSearched) => set({ hasSearched }),
    }),
    {
      name: 'vet-finder-storage',
      partialize: (state) => ({
        filters: state.filters,
        mapCenter: state.mapCenter,
        mapZoom: state.mapZoom,
      }),
    }
  )
);
