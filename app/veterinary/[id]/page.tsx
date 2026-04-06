import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { getVeterinaryById } from '@/service/use-cases';
import { Header, Footer } from '@/components/layout';
import { VetDetailsContent } from './vet-details-content';
import { Skeleton } from '@/components/ui/skeleton';

interface VetDetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

async function VetDetails({ params }: VetDetailsPageProps) {
  const { id } = await params;
  const vet = await getVeterinaryById(id);

  if (!vet) {
    notFound();
  }

  return <VetDetailsContent vet={vet} />;
}

function VetDetailsSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Photo Gallery Skeleton */}
      <div className="grid gap-2 md:grid-cols-4 md:grid-rows-2">
        <Skeleton className="aspect-[4/3] md:col-span-2 md:row-span-2" />
        <Skeleton className="aspect-[4/3] hidden md:block" />
        <Skeleton className="aspect-[4/3] hidden md:block" />
        <Skeleton className="aspect-[4/3] hidden md:block" />
        <Skeleton className="aspect-[4/3] hidden md:block" />
      </div>
      
      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-6 w-1/2" />
          <Skeleton className="h-32" />
        </div>
        <div>
          <Skeleton className="h-64" />
        </div>
      </div>
    </div>
  );
}

export default async function VetDetailsPage(props: VetDetailsPageProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Suspense fallback={<VetDetailsSkeleton />}>
          <VetDetails {...props} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
