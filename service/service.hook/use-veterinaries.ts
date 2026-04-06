import { useQuery } from '@tanstack/react-query';
import type { SearchFilters, SearchResponse, Veterinary } from '@/types';
import { searchVeterinaries, getVeterinaryById } from '@/service/use-cases';

/**
 * Hook to search veterinaries
 */
export function useSearchVeterinaries(filters: SearchFilters, enabled = true) {
  return useQuery<SearchResponse>({
    queryKey: ['veterinaries', 'search', filters],
    queryFn: () => searchVeterinaries(filters),
    enabled,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

/**
 * Hook to get veterinary by ID
 */
export function useVeterinaryById(id: string, enabled = true) {
  return useQuery<Veterinary | null>({
    queryKey: ['veterinary', id],
    queryFn: () => getVeterinaryById(id),
    enabled: enabled && !!id,
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
}
