import type { SearchFilters, Veterinary, SearchResponse } from '@/types';
import { mockVeterinaries } from '@/mock/veterinaries';

// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Search veterinaries with filters
 */
export async function searchVeterinaries(
  filters: SearchFilters
): Promise<SearchResponse> {
  await delay(800); // Simulate network delay

  let results = [...mockVeterinaries];

  // Filter by location
  if (filters.location) {
    const locationLower = filters.location.toLowerCase();
    results = results.filter(
      (vet) =>
        vet.city.toLowerCase().includes(locationLower) ||
        vet.neighborhood.toLowerCase().includes(locationLower) ||
        vet.address.toLowerCase().includes(locationLower)
    );
  }

  // Filter by animal types
  if (filters.animalTypes.length > 0) {
    results = results.filter((vet) =>
      filters.animalTypes.some((type) => vet.animalTypes.includes(type))
    );
  }

  // Filter by services
  if (filters.services.length > 0) {
    results = results.filter((vet) =>
      filters.services.some((service) =>
        vet.services.some((s) => s.name.toLowerCase().includes(service.toLowerCase()))
      )
    );
  }

  // Sort results
  switch (filters.sortBy) {
    case 'rating':
      results.sort((a, b) => b.rating - a.rating);
      break;
    case 'name':
      results.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'distance':
      // For MVP, just use random distances
      results.sort(() => Math.random() - 0.5);
      break;
  }

  return {
    veterinaries: results,
    total: results.length,
    page: 1,
    pageSize: 20,
  };
}

/**
 * Get veterinary by ID
 */
export async function getVeterinaryById(id: string): Promise<Veterinary | null> {
  await delay(500);
  return mockVeterinaries.find((vet) => vet.id === id) || null;
}
