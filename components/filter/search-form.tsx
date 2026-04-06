'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { MapPin, Search, X } from 'lucide-react';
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
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from '@/components/ui/form';
import { useVetFinderStore } from '@/store';
import { searchForm, serviceOptions, animalTypeOptions } from '@/mock/content';
import type { ServiceType, AnimalType } from '@/types';

const searchSchema = z.object({
  location: z.string().min(1, searchForm.validationMessages.locationRequired),
  services: z.array(z.string()),
  animalType: z.string().optional(),
});

type SearchFormValues = z.infer<typeof searchSchema>;

interface SearchFormProps {
  variant?: 'hero' | 'compact';
  onSearch?: () => void;
}

export function SearchForm({ variant = 'hero', onSearch }: SearchFormProps) {
  const router = useRouter();
  const { setLocation, setServices, setAnimalTypes, setHasSearched, filters } = useVetFinderStore();

  const form = useForm<SearchFormValues>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      location: filters.location || '',
      services: filters.services || [],
      animalType: filters.animalTypes[0] || '',
    },
  });

  const selectedServices = form.watch('services');

  const toggleService = (service: string) => {
    const current = form.getValues('services');
    if (current.includes(service)) {
      form.setValue('services', current.filter((s) => s !== service));
    } else {
      form.setValue('services', [...current, service]);
    }
  };

  const onSubmit = (data: SearchFormValues) => {
    setLocation(data.location);
    setServices(data.services as ServiceType[]);
    setAnimalTypes(data.animalType ? [data.animalType as AnimalType] : []);
    setHasSearched(true);

    if (onSearch) {
      onSearch();
    } else {
      router.push('/search');
    }
  };

  if (variant === 'compact') {
    return (
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex items-center gap-2">
          <FormField
            control={form.control}
            name="location"
            render={({ field }) => (
              <FormItem className="flex-1">
                <FormControl>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder={searchForm.locationPlaceholderCompact}
                      className="pl-9"
                      {...field}
                    />
                  </div>
                </FormControl>
              </FormItem>
            )}
          />
          <Button type="submit" size="icon">
            <Search className="h-4 w-4" />
          </Button>
        </form>
      </Form>
    );
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="w-full max-w-3xl rounded-2xl border border-border bg-card p-6 shadow-lg"
      >
        <div className="grid gap-6 md:grid-cols-2">
          {/* Location Input */}
          <FormField
            control={form.control}
            name="location"
            render={({ field }) => (
              <FormItem className="md:col-span-2">
                <FormLabel className="text-sm font-medium text-foreground">{searchForm.locationLabel}</FormLabel>
                <FormControl>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder={searchForm.locationPlaceholder}
                      className="h-12 pl-10 text-base"
                      {...field}
                    />
                  </div>
                </FormControl>
              </FormItem>
            )}
          />

          {/* Animal Type Select */}
          <FormField
            control={form.control}
            name="animalType"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium text-foreground">{searchForm.animalTypeLabel}</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder={searchForm.animalTypePlaceholder} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {animalTypeOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FormItem>
            )}
          />

          {/* Services Multi-Select */}
          <FormField
            control={form.control}
            name="services"
            render={() => (
              <FormItem>
                <FormLabel className="text-sm font-medium text-foreground">{searchForm.servicesLabel}</FormLabel>
                <Select onValueChange={toggleService}>
                  <FormControl>
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder={searchForm.servicesPlaceholder(selectedServices.length)} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {serviceOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        <span className="flex items-center gap-2">
                          {selectedServices.includes(option.value) && (
                            <span className="h-2 w-2 rounded-full bg-primary" />
                          )}
                          {option.label}
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FormItem>
            )}
          />
        </div>

        {/* Selected Services Tags */}
        {selectedServices.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {selectedServices.map((service) => {
              const label = serviceOptions.find((s) => s.value === service)?.label;
              return (
                <Badge
                  key={service}
                  variant="secondary"
                  className="cursor-pointer gap-1 px-3 py-1"
                  onClick={() => toggleService(service)}
                >
                  {label}
                  <X className="h-3 w-3" />
                </Badge>
              );
            })}
          </div>
        )}

        <Button
          type="submit"
          size="lg"
          className="mt-6 w-full gap-2"
        >
          <Search className="h-5 w-5" />
          {searchForm.submitButton}
        </Button>
      </form>
    </Form>
  );
}
