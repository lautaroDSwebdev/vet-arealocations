'use client';

import { SearchForm } from '@/components/filter';
import { PawPrint, Heart, Shield } from 'lucide-react';
import { hero } from '@/mock/content';

const statIcons = [Heart, Shield, PawPrint];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-secondary/50 to-background pb-16 pt-12 md:pb-24 md:pt-16">
      {/* Background Pattern */}
      <div className="absolute inset-0 -z-10 opacity-30">
        <div className="absolute left-1/4 top-1/4 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute right-1/4 top-1/2 h-48 w-48 rounded-full bg-accent/20 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          {/* Badge */}
          <div className="mb-6 flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <PawPrint className="h-4 w-4" />
            <span>{hero.badge}</span>
          </div>

          {/* Headline */}
          <h1 className="max-w-4xl text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            {hero.title}{' '}
            <span className="text-primary">{hero.titleHighlight}</span> {hero.titleEnd}
          </h1>

          {/* Subheadline */}
          <p className="mt-6 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl">
            {hero.subtitle}
          </p>

          {/* Stats */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-8 text-sm">
            {hero.stats.map((stat, index) => {
              const Icon = statIcons[index];
              return (
                <div key={stat.label} className="flex items-center gap-2">
                  <Icon className="h-5 w-5 text-primary" />
                  <span className="text-muted-foreground">
                    <strong className="text-foreground">{stat.value}</strong> {stat.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Search Form */}
          <div className="mt-10 w-full max-w-3xl">
            <SearchForm />
          </div>
        </div>
      </div>
    </section>
  );
}
