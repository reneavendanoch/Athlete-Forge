"use client";

import { SportsCategoryFilter } from "@/components/common/sports-category-filter";

interface ScoutFiltersProps {
    selectedSport: string | null;
    onSportChange: (sport: string | null) => void;
}

export function ScoutFilters({ selectedSport, onSportChange }: ScoutFiltersProps) {
    return (
        <SportsCategoryFilter
            selectedSport={selectedSport}
            onSportChange={onSportChange}
            className="w-full md:w-64 shrink-0"
        />
    );
}
