"use client";

import Link from "next/link";
import { MainNav } from "@/components/layout/main-nav";
import { SiteFooter } from "@/components/layout/footer";
import { MarketplaceFilters } from "@/features/marketplace/components/marketplace-filters";
import { AthleteCard } from "@/features/marketplace/components/athlete-card";
import { EXPANDED_MARKETPLACE_ATHLETES } from "@athlete-forge/shared";
import { MarketplaceAthlete } from "@/features/marketplace/data/mock-marketplace-data";
import { Button } from "@/components/ui/button";
import { ImmersiveHero } from "@/features/marketplace/components/immersive-hero";
import { BrowseCategories } from "@/features/marketplace/components/browse-categories";


const CATEGORIES: MarketplaceAthlete['classification'][] = [
  'Aerobic Endurance',
  'Anaerobic Power',
  'Maximal Strength',
  'Agility & Reaction',
  'Precision Control'
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <MainNav />

      {/* --- SOCIAL STORIES --- */}


      {/* --- HERO SECTION: MARKETPLACE --- */}
      <ImmersiveHero />
      <BrowseCategories />

      {/* --- MARKETPLACE SECTION --- */}
      <main className="container mx-auto px-4 py-12" id="marketplace">
        <div className="flex flex-col md:flex-row gap-8">

          {/* Sidebar Filters */}
          <aside className="w-full md:w-64 shrink-0">
            <div className="sticky top-24">
              <MarketplaceFilters />
            </div>
          </aside>

          {/* Athlete Grid (Grouped by Category) */}
          <div className="flex-1 space-y-16">

            {CATEGORIES.map(category => {
              const categoryAthletes = EXPANDED_MARKETPLACE_ATHLETES.filter(a => a.classification === category);
              if (categoryAthletes.length === 0) return null;

              return (
                <div key={category}>
                  <div className="flex items-center justify-between mb-6 border-b border-border/50 pb-2">
                    <div className="flex items-baseline gap-3">
                      <h2 className="text-2xl font-black text-foreground uppercase tracking-tight">{category}</h2>
                      <span className="text-sm font-medium text-muted-foreground">({categoryAthletes.length} Athletes)</span>
                    </div>
                    <Button variant="ghost" size="sm" className="hidden sm:flex">View Category &rarr;</Button>
                  </div>

                  {/* 6-Column Grid Layout */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                    {categoryAthletes.map((athlete) => (
                      <AthleteCard key={athlete.id} athlete={athlete} />
                    ))}
                  </div>
                </div>
              );
            })}

            <div className="mt-12 flex justify-center pt-8 border-t border-dashed border-border">
              <Button variant="outline" size="lg" className="w-full md:w-auto px-12">
                Load More Athletes
              </Button>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
