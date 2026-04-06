'use client';

import { MapPin, Filter, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { useVetFinderStore } from '@/store';
import { searchFilters, serviceOptions, animalTypeOptions } from '@/mock/content';
import type { ServiceType, AnimalType } from '@/types';
import { useState } from 'react';

export function SearchFilters() {
  const { 
    filters, 
    setLocation, 
    setServices, 
    setAnimalTypes, 
    setSortBy,
    resetFilters,
    setHasSearched 
  } = useVetFinderStore();
  
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  const handleLocationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocation(e.target.value);
    setHasSearched(true);
  };

  const toggleService = (service: ServiceType) => {
    const current = filters.services;
    if (current.includes(service)) {
      setServices(current.filter((s) => s !== service));
    } else {
      setServices([...current, service]);
    }
    setHasSearched(true);
  };

  const toggleAnimalType = (type: AnimalType) => {
    const current = filters.animalTypes;
    if (current.includes(type)) {
      setAnimalTypes(current.filter((t) => t !== type));
    } else {
      setAnimalTypes([...current, type]);
    }
    setHasSearched(true);
  };

  const activeFiltersCount = filters.services.length + filters.animalTypes.length;

  return (
    <div className="border-b border-border bg-card p-4">
      <div className="flex flex-wrap items-center gap-3">
        {/* Location Input */}
        <div className="relative flex-1">
          <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder={searchFilters.locationPlaceholder}
            value={filters.location}
            onChange={handleLocationChange}
            className="pl-9"
          />
        </div>

        {/* Sort By */}
        <Select
          value={filters.sortBy}
          onValueChange={(value) => {
            setSortBy(value as 'rating' | 'distance' | 'name');
            setHasSearched(true);
          }}
        >
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="rating">{searchFilters.sortOptions.rating}</SelectItem>
            <SelectItem value="distance">{searchFilters.sortOptions.distance}</SelectItem>
            <SelectItem value="name">{searchFilters.sortOptions.name}</SelectItem>
          </SelectContent>
        </Select>

        {/* Filters Sheet */}
        <Sheet open={isFiltersOpen} onOpenChange={setIsFiltersOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" className="gap-2">
              <Filter className="h-4 w-4" />
              {searchFilters.filtersButton}
              {activeFiltersCount > 0 && (
                <Badge variant="secondary" className="ml-1 h-5 w-5 rounded-full p-0">
                  {activeFiltersCount}
                </Badge>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>{searchFilters.filtersTitle}</SheetTitle>
            </SheetHeader>
            <div className="mt-6 space-y-6">
              {/* Animal Types */}
              <div>
                <h3 className="mb-3 text-sm font-medium text-foreground">{searchFilters.animalTypeTitle}</h3>
                <div className="flex flex-wrap gap-2">
                  {animalTypeOptions.map((option) => (
                    <Badge
                      key={option.value}
                      variant={filters.animalTypes.includes(option.value as AnimalType) ? 'default' : 'outline'}
                      className="cursor-pointer"
                      onClick={() => toggleAnimalType(option.value as AnimalType)}
                    >
                      {option.label}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Services */}
              <div>
                <h3 className="mb-3 text-sm font-medium text-foreground">{searchFilters.servicesTitle}</h3>
                <div className="flex flex-wrap gap-2">
                  {serviceOptions.map((option) => (
                    <Badge
                      key={option.value}
                      variant={filters.services.includes(option.value as ServiceType) ? 'default' : 'outline'}
                      className="cursor-pointer"
                      onClick={() => toggleService(option.value as ServiceType)}
                    >
                      {option.label}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Reset */}
              {activeFiltersCount > 0 && (
                <Button
                  variant="ghost"
                  className="w-full"
                  onClick={() => {
                    resetFilters();
                    setIsFiltersOpen(false);
                  }}
                >
                  {searchFilters.clearAllFilters}
                </Button>
              )}
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Active Filters Display */}
      {activeFiltersCount > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {filters.animalTypes.map((type) => {
            const label = animalTypeOptions.find((o) => o.value === type)?.label;
            return (
              <Badge
                key={type}
                variant="secondary"
                className="cursor-pointer gap-1"
                onClick={() => toggleAnimalType(type)}
              >
                {label}
                <X className="h-3 w-3" />
              </Badge>
            );
          })}
          {filters.services.map((service) => {
            const label = serviceOptions.find((o) => o.value === service)?.label;
            return (
              <Badge
                key={service}
                variant="secondary"
                className="cursor-pointer gap-1"
                onClick={() => toggleService(service)}
              >
                {label}
                <X className="h-3 w-3" />
              </Badge>
            );
          })}
        </div>
      )}
    </div>
  );
}
