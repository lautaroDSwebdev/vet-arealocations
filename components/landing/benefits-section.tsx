import { 
  Shield, 
  Clock, 
  Star, 
  Heart, 
  MapPin, 
  Phone 
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { benefits } from '@/mock/content';

const benefitIcons = [Shield, Clock, Star, Heart, MapPin, Phone];

export function BenefitsSection() {
  return (
    <section id="benefits" className="bg-secondary/30 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {benefits.title}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            {benefits.subtitle}
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.items.map((benefit, index) => {
            const Icon = benefitIcons[index];
            return (
              <Card 
                key={benefit.title} 
                className="border-border bg-card transition-shadow hover:shadow-md"
              >
                <CardContent className="flex items-start gap-4 p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{benefit.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {benefit.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
