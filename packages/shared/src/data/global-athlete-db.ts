import { MarketplaceAthlete } from "./mock-marketplace-data";
import { SportDiscipline } from "./sport-categories";

const FIRST_NAMES = [
    "James", "John", "Robert", "Michael", "William", "David", "Richard", "Joseph", "Thomas", "Charles",
    "Christopher", "Daniel", "Matthew", "Anthony", "Donald", "Mark", "Paul", "Steven", "Andrew", "Kenneth",
    "Olivia", "Emma", "Ava", "Sophia", "Isabella", "Charlotte", "Amelia", "Mia", "Harper", "Evelyn",
    "Abigail", "Emily", "Ella", "Elizabeth", "Camila", "Luna", "Sofia", "Avery", "Mila", "Aria",
    "Mohammed", "Ali", "Fatima", "Zara", "Wei", "Li", "Hiroshi", "Yuki", "Sven", "Lars"
];

const LAST_NAMES = [
    "Smith", "Johnson", "Williams", "Jones", "Brown", "Davis", "Miller", "Wilson", "Moore", "Taylor",
    "Anderson", "Thomas", "Jackson", "White", "Harris", "Martin", "Thompson", "Garcia", "Martinez", "Robinson",
    "Lee", "Kim", "Chen", "Wang", "Singh", "Patel", "Nguyen", "Yamamoto", "Tanaka", "Silva",
    "Santos", "Ferrari", "Rossi", "Müller", "Schmidt", "Dubois", "Moreau", "Novak", "Ivanov", "Popov"
];

const COUNTRIES = [
    { code: 'US', flag: '🇺🇸' }, { code: 'GB', flag: '🇬🇧' }, { code: 'FR', flag: '🇫🇷' }, { code: 'DE', flag: '🇩🇪' },
    { code: 'BR', flag: '🇧🇷' }, { code: 'ES', flag: '🇪🇸' }, { code: 'IT', flag: '🇮🇹' }, { code: 'JP', flag: '🇯🇵' },
    { code: 'CN', flag: '🇨🇳' }, { code: 'AU', flag: '🇦🇺' }, { code: 'KE', flag: '🇰🇪' }, { code: 'JM', flag: '🇯🇲' },
    { code: 'NL', flag: '🇳🇱' }, { code: 'SE', flag: '🇸🇪' }, { code: 'NO', flag: '🇳🇴' }, { code: 'ZA', flag: '🇿🇦' },
    { code: 'AR', flag: '🇦🇷' }, { code: 'IN', flag: '🇮🇳' }, { code: 'MX', flag: '🇲🇽' }, { code: 'KR', flag: '🇰🇷' },
    { code: 'NG', flag: '🇳🇬' }, { code: 'EG', flag: '🇪🇬' }, { code: 'SA', flag: '🇸🇦' }, { code: 'AE', flag: '🇦🇪' }
];

const SPORTS_CONFIG: Record<string, { positions: string[], leagues: string[], cover: string }> = {
    'Football': {
        positions: ['Forward', 'Midfielder', 'Defender', 'Goalkeeper'],
        leagues: ['Premier League', 'La Liga', 'Serie A', 'Bundesliga', 'Ligue 1', 'MLS', 'Brasileirão', 'Saudi Pro League'],
        cover: 'https://images.unsplash.com/photo-1517466787929-bc90951d6dbb?auto=format&fit=crop&q=80&w=1200'
    },
    'Basketball': {
        positions: ['Point Guard', 'Shooting Guard', 'Small Forward', 'Power Forward', 'Center'],
        leagues: ['NBA', 'WNBA', 'EuroLeague', 'CBA', 'NBL'],
        cover: 'https://images.unsplash.com/photo-1546519638-68e109498ee3?auto=format&fit=crop&q=80&w=1200'
    },
    'Tennis': {
        positions: ['Singles Specialist', 'Doubles Specialist', 'Baseline Aggressor'],
        leagues: ['ATP Tour', 'WTA Tour', 'ITF Circuit'],
        cover: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&q=80&w=1200'
    },
    'F1': {
        positions: ['Driver', 'Reserve Driver', 'Academy Driver'],
        leagues: ['Formula 1', 'Formula 2', 'IndyCar', 'WEC'],
        cover: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80&w=1200'
    },
    'Cricket': {
        positions: ['Batsman', 'Bowler (Pace)', 'Bowler (Spin)', 'All-Rounder', 'Wicket-Keeper'],
        leagues: ['IPL', 'The Ashes', 'Big Bash League', 'T20 Blast'],
        cover: 'https://images.unsplash.com/photo-1531415074981-d27a83097156?auto=format&fit=crop&q=80&w=1200'
    },
    'Rugby': {
        positions: ['Forward', 'Back', 'Fly-half', 'Scrum-half'],
        leagues: ['Six Nations', 'Super Rugby', 'Top 14', 'Premiership'],
        cover: 'https://images.unsplash.com/photo-1628891435256-3f71d5e68371?auto=format&fit=crop&q=80&w=1200'
    },
    'eSports': {
        positions: ['IGL', 'Entry Fragger', 'AWPer', 'Support', 'Mid', 'Carry'],
        leagues: ['LEC', 'LCS', 'LCK', 'Valorant Champions Tour', 'CS Major'],
        cover: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1200'
    },
    'MMA': {
        positions: ['Striker', 'Grappler', 'Wrestler', 'BJJ Specialist'],
        leagues: ['UFC', 'Bellator', 'PFL', 'ONE Championship'],
        cover: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=1200'
    },
    'Golf': {
        positions: ['Professional', 'Amateur'],
        leagues: ['PGA Tour', 'LIV Golf', 'DP World Tour', 'LPGA'],
        cover: 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&q=80&w=1200'
    },
    'Baseball': {
        positions: ['Pitcher', 'Catcher', 'Infielder', 'Outfielder'],
        leagues: ['MLB', 'NPB', 'KBO'],
        cover: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&q=80&w=1200'
    }
};

// ... add more if needed, but this covers "Every Sport" for a mock reasonably well

function createRNG(seedStr: string) {
    let seed = 0;
    for (let i = 0; i < seedStr.length; i++) seed += seedStr.charCodeAt(i);
    return function () {
        seed = (seed * 9301 + 49297) % 233280;
        return seed / 233280;
    };
}

function generateGlobalAthlete(id: string): MarketplaceAthlete {
    const rng = createRNG(id);

    // Pick Sport Weighted (Football/Basketball more common)
    const sportKeys = Object.keys(SPORTS_CONFIG);
    const sport = sportKeys[Math.floor(rng() * sportKeys.length)];
    const config = SPORTS_CONFIG[sport];

    const fn = FIRST_NAMES[Math.floor(rng() * FIRST_NAMES.length)];
    const ln = LAST_NAMES[Math.floor(rng() * LAST_NAMES.length)];
    const country = COUNTRIES[Math.floor(rng() * COUNTRIES.length)];
    const gender = rng() > 0.3 ? 'Male' : 'Female'; // Slight bias for male in pro sports stats currently, but close to parity

    return {
        id: `global-${id}`,
        name: `${fn} ${ln}`,
        handle: `@${fn.toLowerCase()}${ln.toLowerCase()}`,
        sport: sport as SportDiscipline, // Type casting for convenience
        position: config.positions[Math.floor(rng() * config.positions.length)],
        avatar: `https://i.pravatar.cc/150?u=${id}`,
        coverImage: config.cover,
        flag: country.flag,
        countryCode: country.code,
        age: 16 + Math.floor(rng() * 20), // 16 to 36
        height: `${(1.6 + rng() * 0.5).toFixed(2)}m`,
        weight: `${(50 + Math.floor(rng() * 60))}kg`,
        socialFollowers: `${(rng() * 15).toFixed(1)}M`,
        monthlyViewers: `${(rng() * 30).toFixed(1)}M`,
        verified: rng() > 0.7,
        brandSponsor: rng() > 0.8 ? ['Nike', 'Adidas', 'Red Bull', 'Puma', 'Visa'][Math.floor(rng() * 5)] : undefined,
        ranking: rng() > 0.8 ? `#${Math.floor(rng() * 100)} Global` : undefined,
        gender,
        season: '2025',
        level: rng() > 0.3 ? 'Pro' : 'Semipro',
        classification: 'Agility & Reaction', // Generic fallbacks for now
        league: config.leagues[Math.floor(rng() * config.leagues.length)],
        team: `Club ${String.fromCharCode(65 + Math.floor(rng() * 26))}${Math.floor(rng() * 100)}`,
        marketValue: Math.floor(rng() * 50000000) + 50000
    } as any;
}

// Generate 500 Athletes
export const GLOBAL_ATHLETE_DB: MarketplaceAthlete[] = Array.from({ length: 500 }, (_, i) => generateGlobalAthlete(String(i + 1000)));
