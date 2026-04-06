'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Star, MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useVetFinderStore } from '@/store';
import type { Veterinary } from '@/types';
import { cn } from '@/lib/utils';
import { vetCard } from '@/mock/content';

interface VetCardProps {
  vet: Veterinary;
}

export function VetCard({ vet }: VetCardProps) {
  const { hoveredVeterinaryId, activeVeterinaryId, setHoveredVeterinaryId } = useVetFinderStore();

  const isHovered = hoveredVeterinaryId === vet.id;
  const isActive = activeVeterinaryId === vet.id;

  return (
    <Link href={`/veterinary/${vet.id}`}>
      <Card
        className={cn(
          'cursor-pointer transition-all duration-200',
          'border-border bg-card hover:border-primary/50 hover:shadow-md',
          (isHovered || isActive) && 'border-primary shadow-md'
        )}
        onMouseEnter={() => setHoveredVeterinaryId(vet.id)}
        onMouseLeave={() => setHoveredVeterinaryId(null)}
      >
        <CardContent className="p-0">
          <div className="flex gap-4 p-4">
            {/* Image */}
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-muted">
              <Image
                src={vet.mainPhoto}
                alt={vet.name}
                fill
                className="object-cover"
              />
              {vet.isOpen && (
                <div className="absolute left-1 top-1">
                  <Badge variant="default" className="bg-green-500 text-xs text-white">
                    {vetCard.openBadge}
                  </Badge>
                </div>
              )}
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col justify-between">
              <div>
                <h3 className="line-clamp-1 font-semibold text-foreground">
                  {vet.name}
                </h3>
                
                {/* Rating */}
                <div className="mt-1 flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium text-foreground">
                    {vet.rating.toFixed(1)}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {vetCard.reviewsLabel(vet.reviewCount)}
                  </span>
                </div>

                {/* Address */}
                <div className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="h-3 w-3" />
                  <span className="line-clamp-1">{vet.neighborhood}</span>
                </div>
              </div>

              {/* Services */}
              <div className="mt-2 flex flex-wrap gap-1">
                {vet.featuredServices.slice(0, 3).map((service) => (
                  <Badge key={service} variant="secondary" className="text-xs">
                    {service}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

export function VetCardSkeleton() {
  return (
    <Card className="border-border bg-card">
      <CardContent className="p-0">
        <div className="flex gap-4 p-4">
          <div className="h-24 w-24 shrink-0 animate-pulse rounded-lg bg-muted" />
          <div className="flex flex-1 flex-col justify-between">
            <div>
              <div className="h-5 w-3/4 animate-pulse rounded bg-muted" />
              <div className="mt-2 h-4 w-1/2 animate-pulse rounded bg-muted" />
              <div className="mt-2 h-4 w-2/3 animate-pulse rounded bg-muted" />
            </div>
            <div className="mt-2 flex gap-1">
              <div className="h-5 w-16 animate-pulse rounded bg-muted" />
              <div className="h-5 w-16 animate-pulse rounded bg-muted" />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
