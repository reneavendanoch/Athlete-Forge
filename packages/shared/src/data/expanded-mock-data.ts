import { MarketplaceAthlete } from "./mock-marketplace-data";
import { SportDiscipline } from "./sport-categories";

// Helper generator
const NAMES = ["Alex", "Jordan", "Taylor", "Casey", "Riley", "Jamie", "Dakota", "Cameron", "Sam", "Morgan", "Reese", "Quinn", "Aiden", "Harper", "Evelyn", "Jack"];
const LAST_NAMES = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez", "Wilson"];
const COUNTRIES = [
    { code: 'US', flag: '🇺🇸' }, { code: 'GB', flag: '🇬🇧' }, { code: 'FR', flag: '🇫🇷' }, { code: 'DE', flag: '🇩🇪' },
    { code: 'BR', flag: '🇧🇷' }, { code: 'ES', flag: '🇪🇸' }, { code: 'IT', flag: '🇮🇹' }, { code: 'JP', flag: '🇯🇵' },
    { code: 'CN', flag: '🇨🇳' }, { code: 'AU', flag: '🇦🇺' }, { code: 'KE', flag: '🇰🇪' }, { code: 'JM', flag: '🇯🇲' },
    { code: 'NL', flag: '🇳🇱' }, { code: 'SE', flag: '🇸🇪' }, { code: 'NO', flag: '🇳🇴' }, { code: 'ZA', flag: '🇿🇦' }
];

// Deterministic Pseudo-Random Number Generator
function createRNG(seedStr: string) {
    let seed = parseInt(seedStr, 10) || 0;
    return function () {
        seed = (seed * 9301 + 49297) % 233280;
        return seed / 233280;
    };
}

function generateAthlete(id: string, classification: MarketplaceAthlete['classification'], sport: SportDiscipline, gender: 'Male' | 'Female'): MarketplaceAthlete {
    const rng = createRNG(id);

    const fn = NAMES[Math.floor(rng() * NAMES.length)];
    const ln = LAST_NAMES[Math.floor(rng() * LAST_NAMES.length)];
    const country = COUNTRIES[Math.floor(rng() * COUNTRIES.length)];

    // Position/Event specific logic
    let position = 'Professional';
    if (sport === 'Football') position = ['Forward', 'Midfielder', 'Defender'][Math.floor(rng() * 3)];
    if (sport === 'Basketball') position = ['Guard', 'Forward', 'Center'][Math.floor(rng() * 3)];
    // Generic fallback
    if (sport === 'Athletics') position = 'Athlete';

    // Sport-specific Leagues & Events
    let league: string | undefined = undefined;
    if (sport === 'Football') league = ['Premier League', 'La Liga', 'Serie A', 'MLS'][Math.floor(rng() * 4)];
    if (sport === 'Basketball') league = ['NBA', 'EuroLeague', 'G-League'][Math.floor(rng() * 3)];
    if (sport === 'Tennis') league = ['ATP Tour', 'WTA Tour'][Math.floor(rng() * 2)];
    if (sport === 'Rugby') league = ['Top 14', 'Premiership', 'Super Rugby'][Math.floor(rng() * 3)];

    // Tags & Collections
    const tags: string[] = [];
    if (rng() > 0.85) tags.push('Red Bull Athlete');
    if (rng() > 0.9) tags.push('Super Athlete');
    if (rng() > 0.9) tags.push('Nike Elite');

    return {
        id,
        name: `${fn} ${ln}`,
        handle: `@${fn.toLowerCase()}${ln.toLowerCase()}`,
        sport,
        position,
        avatar: `https://i.pravatar.cc/150?u=${id}`,
        coverImage: 'https://images.unsplash.com/photo-1579952363873-27f3bde9be2e?auto=format&fit=crop&q=80&w=1200', // Generic cover for now
        flag: country.flag,
        countryCode: country.code,
        age: 18 + Math.floor(rng() * 14),
        height: `${(1.6 + rng() * 0.4).toFixed(2)}m`,
        weight: `${(50 + Math.floor(rng() * 60))}kg`,
        socialFollowers: `${(rng() * 4).toFixed(1)}M`, // Total across platforms
        monthlyViewers: `${(rng() * 10).toFixed(1)}M`, // Total views
        verified: rng() > 0.4,
        brandSponsor: rng() > 0.6 ? ['Nike', 'Adidas', 'Puma', 'Under Armour', 'Red Bull'][Math.floor(rng() * 5)] : undefined,
        ranking: rng() > 0.7 ? `#${Math.floor(rng() * 50)} Global` : undefined,
        gender,
        season: '2024',
        level: rng() > 0.2 ? 'Pro' : 'Amateur',
        classification,
        league,
        tags: tags.length > 0 ? tags : undefined,
        tournaments: rng() > 0.8 ? ['Olympics 2024'] : undefined
    };
}

const athletes: MarketplaceAthlete[] = [];
let idCounter = 1;

// 1. Aerobic Endurance (Physiological: High VO2Max)
const enduranceSports: SportDiscipline[] = ['Athletics', 'Swimming', 'Athletics', 'Swimming', 'Athletics', 'Swimming'];
for (let i = 0; i < 12; i++) {
    athletes.push(generateAthlete(String(idCounter++), 'Aerobic Endurance', enduranceSports[i % enduranceSports.length], i % 2 === 0 ? 'Male' : 'Female'));
}

// 2. Anaerobic Power (Physiological: ATP-PCr / Glycolytic)
const powerSports: SportDiscipline[] = ['Athletics', 'Athletics', 'Athletics', 'Athletics', 'Freestyle Skiing', 'Athletics'];
for (let i = 0; i < 12; i++) {
    athletes.push(generateAthlete(String(idCounter++), 'Anaerobic Power', powerSports[i % powerSports.length], i % 2 === 0 ? 'Male' : 'Female'));
}

// 3. Maximal Strength (Biomechanical: High Static/Force)
const strengthSports: SportDiscipline[] = ['Athletics', 'Athletics', 'Athletics', 'Athletics', 'Athletics', 'Rugby'];
for (let i = 0; i < 12; i++) {
    athletes.push(generateAthlete(String(idCounter++), 'Maximal Strength', strengthSports[i % strengthSports.length], i % 2 === 0 ? 'Male' : 'Female'));
}

// 4. Agility & Reaction (Biomechanical: Dynamic/Kinematic complexity)
const agilitySports: SportDiscipline[] = ['Football', 'Basketball', 'Tennis', 'Volleyball', 'Tennis', 'Wheelchair Fencing'];
for (let i = 0; i < 12; i++) {
    athletes.push(generateAthlete(String(idCounter++), 'Agility & Reaction', agilitySports[i % agilitySports.length], i % 2 === 0 ? 'Male' : 'Female'));
}

// 5. Precision Control (Biomechanical: Low Dynamic, High Balance/Accuracy)
const precisionSports: SportDiscipline[] = ['Formula 1', 'MotoGP', 'Drifting', 'Alpine Skiing', 'Snowboarding', 'Tennis'];
for (let i = 0; i < 12; i++) {
    athletes.push(generateAthlete(String(idCounter++), 'Precision Control', precisionSports[i % precisionSports.length], i % 2 === 0 ? 'Male' : 'Female'));
}

export const EXPANDED_MARKETPLACE_ATHLETES = athletes;
