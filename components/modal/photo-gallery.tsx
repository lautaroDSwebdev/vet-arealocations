'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

interface PhotoGalleryProps {
  photos: string[];
  mainPhoto: string;
  name: string;
}

export function PhotoGallery({ photos, mainPhoto, name }: PhotoGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const allPhotos = [mainPhoto, ...photos];

  const openLightbox = (index: number) => setSelectedIndex(index);
  const closeLightbox = () => setSelectedIndex(null);

  const goToPrevious = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex - 1 + allPhotos.length) % allPhotos.length);
    }
  };

  const goToNext = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex + 1) % allPhotos.length);
    }
  };

  return (
    <>
      {/* Grid Gallery */}
      <div className="grid gap-2 md:grid-cols-4 md:grid-rows-2">
        {/* Main Photo */}
        <div 
          className="relative aspect-[4/3] cursor-pointer overflow-hidden rounded-lg md:col-span-2 md:row-span-2"
          onClick={() => openLightbox(0)}
        >
          <Image
            src={mainPhoto}
            alt={`${name} - Main`}
            fill
            className="object-cover transition-transform duration-300 hover:scale-105"
            priority
          />
        </div>

        {/* Smaller Photos */}
        {allPhotos.slice(1, 5).map((photo, index) => (
          <div
            key={index}
            className={cn(
              "relative aspect-[4/3] cursor-pointer overflow-hidden rounded-lg",
              index >= 2 && "hidden md:block"
            )}
            onClick={() => openLightbox(index + 1)}
          >
            <Image
              src={photo}
              alt={`${name} - Photo ${index + 2}`}
              fill
              className="object-cover transition-transform duration-300 hover:scale-105"
            />
            {index === 3 && allPhotos.length > 5 && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                <span className="text-lg font-semibold text-white">
                  +{allPhotos.length - 5} more
                </span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Lightbox Dialog */}
      <Dialog open={selectedIndex !== null} onOpenChange={() => closeLightbox()}>
        <DialogContent className="max-w-4xl border-none bg-transparent p-0 shadow-none">
          <div className="relative">
            {/* Close Button */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-2 top-2 z-10 bg-black/50 text-white hover:bg-black/70"
              onClick={closeLightbox}
            >
              <X className="h-5 w-5" />
            </Button>

            {/* Navigation Buttons */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute left-2 top-1/2 z-10 -translate-y-1/2 bg-black/50 text-white hover:bg-black/70"
              onClick={goToPrevious}
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-2 top-1/2 z-10 -translate-y-1/2 bg-black/50 text-white hover:bg-black/70"
              onClick={goToNext}
            >
              <ChevronRight className="h-6 w-6" />
            </Button>

            {/* Image */}
            {selectedIndex !== null && (
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg">
                <Image
                  src={allPhotos[selectedIndex]}
                  alt={`${name} - Photo ${selectedIndex + 1}`}
                  fill
                  className="object-contain"
                />
              </div>
            )}

            {/* Counter */}
            <div className="mt-2 text-center text-sm text-white">
              {selectedIndex !== null && `${selectedIndex + 1} / ${allPhotos.length}`}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
