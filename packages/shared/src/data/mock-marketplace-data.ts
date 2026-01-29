import { SportCategory, SportDiscipline } from "./sport-categories";

export interface MarketplaceAthlete {
    id: string;
    name: string;
    handle: string; // @username
    sport: SportDiscipline;
    category?: SportCategory;
    position: string; // e.g. "Striker", "Point Guard"
    avatar: string;
    coverImage: string;
    flag: string; // Country flag emoji
    countryCode: string; // ISO code for flag lookup if needed
    club?: string;

    // Stats
    age: number;
    height: string; // "1.85m"
    weight: string; // "82kg"

    // Socials
    socialFollowers: string; // "1.2M"
    monthlyViewers: string; // "500K"

    // Commercial
    verified: boolean;
    brandSponsor?: string; // "Nike"
    ranking?: string; // "#4 Global"

    // Categories
    gender: 'Male' | 'Female' | 'Other';
    season: '2024' | '2025';
    level: 'Pro' | 'Semi-Pro' | 'Amateur' | 'Academy';
    classification: 'Aerobic Endurance' | 'Anaerobic Power' | 'Maximal Strength' | 'Agility & Reaction' | 'Precision Control';

    // New Categorization
    league?: string; // e.g. "Premier League", "NBA", "WSL"
    tournaments?: string[]; // e.g. ["Olympics 2024", "World Cup"]
    tags?: string[]; // e.g. ["Red Bull Athlete", "Free Ride", "Super Athlete"]
}

export const MARKETPLACE_ATHLETES: MarketplaceAthlete[] = [
    {
        id: '1',
        name: 'Sarah Jenkins',
        handle: '@sarah.volleyball',
        sport: 'Volleyball',
        position: 'Outside Hitter',
        avatar: '/sarah-avatar.png', // Assuming we have or will use placeholders
        coverImage: 'https://images.unsplash.com/photo-1612872087720-48ca45e4c690?auto=format&fit=crop&q=80&w=800&h=600',
        flag: '🇺🇸',
        countryCode: 'US',
        club: 'Austin Spikes',
        age: 24,
        height: '1.82m',
        weight: '70kg',
        socialFollowers: '1.2M',
        monthlyViewers: '3.4M',
        verified: true,
        brandSponsor: 'Nike',
        ranking: '#12 Global',
        gender: 'Female',
        season: '2024',
        level: 'Pro',
        classification: 'Agility & Reaction'
    },
    {
        id: '2',
        name: 'Marcus Silva',
        handle: '@marcus.striker',
        sport: 'Football',
        position: 'Forward',
        avatar: 'https://i.pravatar.cc/150?u=marcus',
        coverImage: 'https://images.unsplash.com/photo-1579952363873-27f3bde9be2e?auto=format&fit=crop&q=80&w=800&h=600',
        flag: '🇧🇷',
        countryCode: 'BR',
        club: 'São Paulo FC',
        age: 21,
        height: '1.78m',
        weight: '75kg',
        socialFollowers: '850K',
        monthlyViewers: '2.1M',
        verified: true,
        brandSponsor: 'Adidas',
        ranking: 'Top Rated',
        gender: 'Male',
        season: '2024',
        level: 'Pro',
        classification: 'Agility & Reaction'
    },
    // ... (Note: Truncating list for brevity in shared package, logic creates thousands anyway)
    // Minimizing static list to keep package size small since we have generators
];
