
import { SportCategory, SportDiscipline } from "@/features/sports/data/sport-categories";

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
    {
        id: '3',
        name: 'Elena Popov',
        handle: '@elena.tennis',
        sport: 'Tennis',
        position: 'Singles',
        avatar: 'https://i.pravatar.cc/150?u=elena',
        coverImage: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&q=80&w=800&h=600',
        flag: '🇷🇺',
        countryCode: 'RU',
        age: 19,
        height: '1.75m',
        weight: '62kg',
        socialFollowers: '2.1M',
        monthlyViewers: '5M+',
        verified: true,
        brandSponsor: 'Wilson',
        ranking: 'WTA #45',
        gender: 'Female',
        season: '2024',
        level: 'Pro',
        classification: 'Agility & Reaction'
    },
    {
        id: '4',
        name: 'Hiroshi Tanaka',
        handle: '@hiro.baseball',
        sport: 'Baseball',
        position: 'Pitcher',
        avatar: 'https://i.pravatar.cc/150?u=hiroshi',
        coverImage: 'https://images.unsplash.com/photo-1516731557573-2898495c6c03?auto=format&fit=crop&q=80&w=800&h=600',
        flag: '🇯🇵',
        countryCode: 'JP',
        club: 'Tokyo Giants',
        age: 26,
        height: '1.88m',
        weight: '90kg',
        socialFollowers: '500K',
        monthlyViewers: '1.2M',
        verified: true,
        brandSponsor: 'Mizuno',
        ranking: 'Ace',
        gender: 'Male',
        season: '2024',
        level: 'Pro',
        classification: 'Anaerobic Power'
    },
    {
        id: '5',
        name: 'Liam O\'Connor',
        handle: '@liam_rugby',
        sport: 'Rugby',
        position: 'Fly-half',
        avatar: 'https://i.pravatar.cc/150?u=liam',
        coverImage: 'https://images.unsplash.com/photo-1519671239694-846d0a7a242c?auto=format&fit=crop&q=80&w=800&h=600',
        flag: '🇮🇪',
        countryCode: 'IE',
        club: 'Leinster',
        age: 25,
        height: '1.85m',
        weight: '92kg',
        socialFollowers: '120K',
        monthlyViewers: '300K',
        verified: false,
        brandSponsor: 'Canterbury',
        ranking: '',
        gender: 'Male',
        season: '2024',
        level: 'Pro',
        classification: 'Maximal Strength'
    },
    {
        id: '6',
        name: 'Sophie Dubois',
        handle: '@sophie.swim',
        sport: 'Swimming',
        position: 'Freestyle',
        avatar: 'https://i.pravatar.cc/150?u=sophie',
        coverImage: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&q=80&w=800&h=600',
        flag: '🇫🇷',
        countryCode: 'FR',
        club: 'Marseille Swim',
        age: 18,
        height: '1.79m',
        weight: '65kg',
        socialFollowers: '900K',
        monthlyViewers: '2M',
        verified: true,
        brandSponsor: 'Speedo',
        ranking: 'Olympic Hopeful',
        gender: 'Female',
        season: '2024',
        level: 'Amateur',
        classification: 'Aerobic Endurance'
    },
    // Adding more to fill grid
    // --- PARALYMPICS & ADAPTIVE ---
    {
        id: 'para-1',
        name: 'Beatrice Vio',
        handle: '@bebe_vio',
        sport: 'Wheelchair Fencing',
        category: 'ADAPTIVE',
        position: 'Foil B',
        avatar: 'https://images.unsplash.com/photo-1579952363873-27f3bde9be2e?auto=format&fit=crop&q=80&w=150&h=150',
        coverImage: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=800&h=600',
        flag: '🇮🇹', countryCode: 'IT', club: 'Fiamme Oro',
        age: 26, height: '1.65m', weight: '55kg',
        socialFollowers: '1.5M', monthlyViewers: '3M',
        verified: true, brandSponsor: 'Nike', ranking: 'Paralympic Champion',
        gender: 'Female', season: '2024', level: 'Pro', classification: 'Agility & Reaction'
    },
    {
        id: 'para-2',
        name: 'Daniel Dias',
        handle: '@daniel_swim',
        sport: 'Para Swimming',
        category: 'ADAPTIVE',
        position: 'S5 Freestyle',
        avatar: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&q=80&w=150&h=150',
        coverImage: 'https://images.unsplash.com/photo-1519315901367-f34ff9154487?auto=format&fit=crop&q=80&w=800&h=600',
        flag: '🇧🇷', countryCode: 'BR',
        age: 34, height: '1.75m', weight: '68kg',
        socialFollowers: '800K', monthlyViewers: '1.5M',
        verified: true, brandSponsor: 'Speedo', ranking: 'Legend',
        gender: 'Male', season: '2024', level: 'Pro', classification: 'Aerobic Endurance'
    },
    {
        id: 'para-3',
        name: 'Patrick Anderson',
        handle: '@patrick_hoops',
        sport: 'Wheelchair Basketball',
        category: 'ADAPTIVE',
        position: 'Point Guard',
        avatar: 'https://images.unsplash.com/photo-1519861531473-920026393112?auto=format&fit=crop&q=80&w=150&h=150',
        coverImage: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&q=80&w=800&h=600',
        flag: '🇨🇦', countryCode: 'CA', club: 'Canada National Team',
        age: 44, height: '1.80m', weight: '75kg',
        socialFollowers: '250K', monthlyViewers: '600K',
        verified: true, brandSponsor: 'Molten', ranking: 'GOAT',
        gender: 'Male', season: '2024', level: 'Pro', classification: 'Precision Control'
    },

    // --- MOTORSPORT ---
    {
        id: 'moto-1',
        name: 'Max Verstappen',
        handle: '@maxverstappen1',
        sport: 'Formula 1',
        category: 'MOTORSPORT',
        position: 'Driver',
        avatar: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80&w=150&h=150',
        coverImage: 'https://images.unsplash.com/photo-1580273916550-e323be2ebdd4?auto=format&fit=crop&q=80&w=800&h=600',
        flag: '🇳🇱', countryCode: 'NL', club: 'Red Bull Racing',
        age: 26, height: '1.81m', weight: '72kg',
        socialFollowers: '10M', monthlyViewers: '50M',
        verified: true, brandSponsor: 'Red Bull', ranking: 'World Champion',
        gender: 'Male', season: '2024', level: 'Pro', classification: 'Agility & Reaction',
        tags: ['Red Bull Athlete']
    },
    {
        id: 'moto-2',
        name: 'Lewis Hamilton',
        handle: '@lewishamilton',
        sport: 'Formula 1',
        category: 'MOTORSPORT',
        position: 'Driver',
        avatar: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80&w=150&h=150',
        coverImage: 'https://images.unsplash.com/photo-1532906619279-a76e09307c08?auto=format&fit=crop&q=80&w=800&h=600',
        flag: '🇬🇧', countryCode: 'GB', club: 'Ferrari',
        age: 39, height: '1.74m', weight: '73kg',
        socialFollowers: '35M', monthlyViewers: '80M',
        verified: true, brandSponsor: 'Monster Energy', ranking: '7x Champion',
        gender: 'Male', season: '2024', level: 'Pro', classification: 'Precision Control'
    },
    {
        id: 'moto-3',
        name: 'Chase Elliott',
        handle: '@chaseelliott',
        sport: 'NASCAR',
        category: 'MOTORSPORT',
        position: 'Driver',
        avatar: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80&w=150&h=150',
        coverImage: 'https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&q=80&w=800&h=600',
        flag: '🇺🇸', countryCode: 'US', club: 'Hendrick Motorsports',
        age: 28, height: '1.78m', weight: '75kg',
        socialFollowers: '1.8M', monthlyViewers: '5M',
        verified: true, brandSponsor: 'NAPA', ranking: 'Champion',
        gender: 'Male', season: '2024', level: 'Pro', classification: 'Maximal Strength'
    },
    {
        id: 'moto-4',
        name: 'Pecco Bagnaia',
        handle: '@pecco63',
        sport: 'MotoGP',
        category: 'MOTORSPORT',
        position: 'Rider',
        avatar: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=150&h=150',
        coverImage: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&q=80&w=800&h=600',
        flag: '🇮🇹', countryCode: 'IT', club: 'Ducati Lenovo',
        age: 27, height: '1.76m', weight: '67kg',
        socialFollowers: '2.5M', monthlyViewers: '12M',
        verified: true, brandSponsor: 'Monster Energy', ranking: 'World Champion',
        gender: 'Male', season: '2024', level: 'Pro', classification: 'Agility & Reaction'
    },
    {
        id: 'moto-5',
        name: 'Grave Digger Driver',
        handle: '@monstertruck_legend',
        sport: 'Monster Trucks',
        category: 'MOTORSPORT',
        position: 'Driver',
        avatar: 'https://images.unsplash.com/photo-1605218453305-6a589dc56372?auto=format&fit=crop&q=80&w=150&h=150',
        coverImage: 'https://images.unsplash.com/photo-1599478477014-998971cb3206?auto=format&fit=crop&q=80&w=800&h=600',
        flag: '🇺🇸', countryCode: 'US', club: 'Monster Jam',
        age: 35, height: '1.85m', weight: '90kg',
        socialFollowers: '500K', monthlyViewers: '2M',
        verified: true, brandSponsor: 'BKT', ranking: 'Icon',
        gender: 'Male', season: '2024', level: 'Pro', classification: 'Maximal Strength'
    },

    // --- WINTER ---
    {
        id: 'wnt-1',
        name: 'Mikaela Shiffrin',
        handle: '@mikaelashiffrin',
        sport: 'Alpine Skiing',
        category: 'WINTER',
        position: 'Slalom',
        avatar: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?auto=format&fit=crop&q=80&w=150&h=150',
        coverImage: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?auto=format&fit=crop&q=80&w=800&h=600',
        flag: '🇺🇸', countryCode: 'US',
        age: 28, height: '1.70m', weight: '64kg',
        socialFollowers: '3M', monthlyViewers: '8M',
        verified: true, brandSponsor: 'Atomic', ranking: 'GOAT',
        gender: 'Female', season: '2024', level: 'Pro', classification: 'Agility & Reaction'
    },
    {
        id: 'wnt-2',
        name: 'Shaun White',
        handle: '@shaunwhite',
        sport: 'Snowboarding',
        category: 'WINTER',
        position: 'Halfpipe',
        avatar: 'https://images.unsplash.com/photo-1521410403530-58999884639d?auto=format&fit=crop&q=80&w=150&h=150',
        coverImage: 'https://images.unsplash.com/photo-1565992441121-4367c2967103?auto=format&fit=crop&q=80&w=800&h=600',
        flag: '🇺🇸', countryCode: 'US',
        age: 37, height: '1.73m', weight: '70kg',
        socialFollowers: '5M', monthlyViewers: '2M',
        verified: true, brandSponsor: 'Whitespace', ranking: 'Legend',
        gender: 'Male', season: '2024', level: 'Pro', classification: 'Anaerobic Power'
    },
    {
        id: 'wnt-3',
        name: 'Eileen Gu',
        handle: '@eileen_gu_',
        sport: 'Freestyle Skiing',
        category: 'WINTER',
        position: 'Big Air',
        avatar: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?auto=format&fit=crop&q=80&w=150&h=150',
        coverImage: 'https://images.unsplash.com/photo-1612980649533-5c7438e8331d?auto=format&fit=crop&q=80&w=800&h=600',
        flag: '🇨🇳', countryCode: 'CN',
        age: 20, height: '1.75m', weight: '60kg',
        socialFollowers: '8M', monthlyViewers: '20M',
        verified: true, brandSponsor: 'Red Bull', ranking: 'Olympic Champ',
        gender: 'Female', season: '2024', level: 'Pro', classification: 'Agility & Reaction',
        tags: ['Red Bull Athlete', 'Fashion Icon']
    },

    // --- CAR CULTURE & EXTREME ---
    {
        id: 'car-1',
        name: 'Ken Block Legacy',
        handle: '@kblock43',
        sport: 'Drifting',
        category: 'MOTORSPORT',
        position: 'Gymkhana Leader',
        avatar: 'https://images.unsplash.com/photo-1580273916550-e323be2ebdd4?auto=format&fit=crop&q=80&w=150&h=150',
        coverImage: 'https://images.unsplash.com/photo-1599478477014-998971cb3206?auto=format&fit=crop&q=80&w=800&h=600',
        flag: '🇺🇸', countryCode: 'US', club: 'Hoonigan',
        age: 55, height: '1.83m', weight: '80kg',
        socialFollowers: '20M', monthlyViewers: '10M',
        verified: true, brandSponsor: 'Audi', ranking: 'Legend',
        gender: 'Male', season: '2024', level: 'Pro', classification: 'Precision Control',
        tags: ['Hoonigan', 'Gymkhana']
    },
    {
        id: 'car-2',
        name: 'The Lowrider King',
        handle: '@lowrider_mag',
        sport: 'Low Riders',
        category: 'CAR_CULTURE',
        position: 'Builder',
        avatar: 'https://images.unsplash.com/photo-1605218453305-6a589dc56372?auto=format&fit=crop&q=80&w=150&h=150',
        coverImage: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=800&h=600',
        flag: '🇺🇸', countryCode: 'US', club: 'LA Customs',
        age: 40, height: '1.80m', weight: '90kg',
        socialFollowers: '1.2M', monthlyViewers: '3M',
        verified: true, brandSponsor: 'Hydraulics Co', ranking: 'Master Builder',
        gender: 'Male', season: '2024', level: 'Pro', classification: 'Precision Control'
    },
    {
        id: 'car-3',
        name: 'Underground Tuner',
        handle: '@jdm_culture',
        sport: 'Tuning',
        category: 'CAR_CULTURE',
        position: 'Mechanic',
        avatar: 'https://images.unsplash.com/photo-1610427334795-1f91b7d3419e?auto=format&fit=crop&q=80&w=150&h=150',
        coverImage: 'https://images.unsplash.com/photo-1568605117463-b68e959635e0?auto=format&fit=crop&q=80&w=800&h=600',
        flag: '🇯🇵', countryCode: 'JP', club: 'Tokyo Drift',
        age: 25, height: '1.75m', weight: '65kg',
        socialFollowers: '2.5M', monthlyViewers: '5M',
        verified: false, brandSponsor: 'HKS', ranking: 'Street Legend',
        gender: 'Male', season: '2024', level: 'Semi-Pro', classification: 'Precision Control'
    },
    {
        id: 'xtrm-1',
        name: 'Felix Baumgartner',
        handle: '@felixbaumgartner',
        sport: 'Parachuting',
        category: 'EXTREME',
        position: 'Base Jumper',
        avatar: 'https://images.unsplash.com/photo-1445548671936-e1ff8a6a6b20?auto=format&fit=crop&q=80&w=150&h=150',
        coverImage: 'https://images.unsplash.com/photo-1521657242978-5a02e5d93e18?auto=format&fit=crop&q=80&w=800&h=600',
        flag: '🇦🇹', countryCode: 'AT',
        age: 54, height: '1.78m', weight: '75kg',
        socialFollowers: '4M', monthlyViewers: '1M',
        verified: true, brandSponsor: 'Red Bull', ranking: 'Record Holder',
        gender: 'Male', season: '2024', level: 'Pro', classification: 'Anaerobic Power',
        tags: ['Red Bull Stratos']
    },
    {
        id: 'xtrm-2',
        name: 'Travis Pastrana',
        handle: '@travispastrana',
        sport: 'Motocross',
        category: 'MOTORSPORT',
        position: 'Freestyle',
        avatar: 'https://images.unsplash.com/photo-1579952363873-27f3bde9be2e?auto=format&fit=crop&q=80&w=150&h=150',
        coverImage: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&q=80&w=800&h=600',
        flag: '🇺🇸', countryCode: 'US', club: 'Nitro Circus',
        age: 40, height: '1.88m', weight: '88kg',
        socialFollowers: '8M', monthlyViewers: '15M',
        verified: true, brandSponsor: 'Red Bull', ranking: 'Icon',
        gender: 'Male', season: '2024', level: 'Pro', classification: 'Agility & Reaction'
    },
    {
        id: 'h2o-1',
        name: 'Tom Slingsby',
        handle: '@tomslingsby',
        sport: 'SailGP',
        category: 'WATER_MOTOR',
        position: 'Skipper',
        avatar: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=150&h=150',
        coverImage: 'https://images.unsplash.com/photo-1540932296774-780c1032dfdc?auto=format&fit=crop&q=80&w=800&h=600',
        flag: '🇦🇺', countryCode: 'AU', club: 'Australia SailGP',
        age: 39, height: '1.85m', weight: '88kg',
        socialFollowers: '100K', monthlyViewers: '500K',
        verified: true, brandSponsor: 'Rolex', ranking: 'Champion',
        gender: 'Male', season: '2024', level: 'Pro', classification: 'Aerobic Endurance'
    },
    {
        id: 'h2o-2',
        name: 'Jet Ski Pro',
        handle: '@jetski_world',
        sport: 'Jet Ski Racing',
        category: 'WATER_MOTOR',
        position: 'Racer',
        avatar: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=150&h=150',
        coverImage: 'https://images.unsplash.com/photo-1591187428807-6c0722cc2195?auto=format&fit=crop&q=80&w=800&h=600',
        flag: '🇫🇷', countryCode: 'FR',
        age: 28, height: '1.75m', weight: '70kg',
        socialFollowers: '200K', monthlyViewers: '800K',
        verified: false, brandSponsor: 'Sea-Doo', ranking: 'Top 10',
        gender: 'Male', season: '2024', level: 'Pro', classification: 'Agility & Reaction'
    }
];
