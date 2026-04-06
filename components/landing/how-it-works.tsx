import { Search, MapPin, Phone } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { howItWorks } from '@/mock/content';

const stepIcons = [Search, MapPin, Phone];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {howItWorks.title}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            {howItWorks.subtitle}
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {howItWorks.steps.map((step, index) => {
            const Icon = stepIcons[index];
            return (
              <Card key={step.title} className="relative border-border bg-card">
                <CardContent className="flex flex-col items-center p-8 text-center">
                  {/* Step Number */}
                  <div className="absolute -top-4 left-1/2 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                    {index + 1}
                  </div>

                  {/* Icon */}
                  <div className="mb-4 mt-2 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>

                  {/* Content */}
                  <h3 className="mb-2 text-xl font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
