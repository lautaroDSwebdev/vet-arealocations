'use client';

import { useQuery } from '@tanstack/react-query';
import { VetCard, VetCardSkeleton } from '@/components/vet-card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useVetFinderStore } from '@/store';
import { searchVeterinaries } from '@/service/use-cases';
import { Empty } from '@/components/ui/empty';
import { AlertCircle, Search } from 'lucide-react';
import { toast } from 'sonner';
import { useEffect } from 'react';
import type { Veterinary } from '@/types';
import { searchResults } from '@/mock/content';

interface SearchResultsProps {
  onResultsLoaded?: (vets: Veterinary[]) => void;
}

export function SearchResults({ onResultsLoaded }: SearchResultsProps) {
  const { filters, hasSearched } = useVetFinderStore();

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['veterinaries', filters],
    queryFn: () => searchVeterinaries(filters),
    enabled: hasSearched || filters.location !== '',
  });

  useEffect(() => {
    if (data?.veterinaries) {
      onResultsLoaded?.(data.veterinaries);
    }
  }, [data, onResultsLoaded]);

  useEffect(() => {
    if (isError && error) {
      toast.error(searchResults.error.toast);
    }
  }, [isError, error]);

  if (!hasSearched && filters.location === '') {
    return (
      <div className="flex h-full items-center justify-center p-8">
        <Empty
          icon={Search}
          title={searchResults.startSearch.title}
          description={searchResults.startSearch.description}
        />
      </div>
    );
  }

  if (isLoading) {
    return (
      <ScrollArea className="h-full">
        <div className="space-y-4 p-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <VetCardSkeleton key={i} />
          ))}
        </div>
      </ScrollArea>
    );
  }

  if (isError) {
    return (
      <div className="flex h-full items-center justify-center p-8">
        <Empty
          icon={AlertCircle}
          title={searchResults.error.title}
          description={searchResults.error.description}
        />
      </div>
    );
  }

  if (!data || data.veterinaries.length === 0) {
    return (
      <div className="flex h-full items-center justify-center p-8">
        <Empty
          icon={Search}
          title={searchResults.noResults.title}
          description={searchResults.noResults.description}
        />
      </div>
    );
  }

  return (
    <ScrollArea className="h-full">
      <div className="space-y-4 p-4">
        <p className="text-sm text-muted-foreground">
          {searchResults.foundResults(data.veterinaries.length)}
        </p>
        {data.veterinaries.map((vet) => (
          <VetCard key={vet.id} vet={vet} />
        ))}
      </div>
    </ScrollArea>
  );
}
