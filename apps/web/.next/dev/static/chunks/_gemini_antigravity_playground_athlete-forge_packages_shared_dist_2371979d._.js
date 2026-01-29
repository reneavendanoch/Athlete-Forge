(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/.gemini/antigravity/playground/athlete-forge/packages/shared/dist/types.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/.gemini/antigravity/playground/athlete-forge/packages/shared/dist/data/sport-categories.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.ALL_DISCIPLINES = exports.SPORT_CATEGORIES = void 0;
exports.SPORT_CATEGORIES = {
    STANDARD: {
        id: 'std',
        label: 'Standard Sports',
        disciplines: [
            'Football',
            'Basketball',
            'Tennis',
            'Volleyball',
            'Rugby',
            'Baseball',
            'Table Tennis',
            'Swimming',
            'Athletics'
        ]
    },
    WINTER: {
        id: 'wnt',
        label: 'Winter Sports',
        disciplines: [
            'Alpine Skiing',
            'Freestyle Skiing',
            'Snowboarding',
            'Ice Hockey',
            'Figure Skating',
            'Biathlon',
            'Curling',
            'Ski Jumping'
        ]
    },
    MOTORSPORT: {
        id: 'moto',
        label: 'Motorsport',
        disciplines: [
            'Formula 1',
            'NASCAR',
            'MotoGP',
            'WRC (Rally)',
            'IndyCar',
            'Endurance Racing',
            'Karting',
            'Drag Racing',
            'Drifting',
            'Motocross',
            'Supersteps',
            'Monster Trucks'
        ]
    },
    WATER_MOTOR: {
        id: 'h2o-moto',
        label: 'Water Motorsport',
        disciplines: [
            'F1 Powerboat',
            'Jet Ski Racing',
            'Offshore Powerboat',
            'SailGP',
            'America\'s Cup',
            'Hydroplane'
        ]
    },
    ADAPTIVE: {
        id: 'para',
        label: 'Paralympics & Adaptive',
        disciplines: [
            'Wheelchair Basketball',
            'Para Athletics',
            'Para Swimming',
            'Sitting Volleyball',
            'Wheelchair Rugby',
            'Para Cycling',
            'Boccia',
            'Goalball',
            'Para Ice Hockey',
            'Wheelchair Fencing'
        ]
    },
    EXTREME: {
        id: 'xtrm',
        label: 'Extreme & Action',
        disciplines: [
            'Skateboarding',
            'BMX',
            'Surfing',
            'Parachuting',
            'Base Jumping',
            'Parkour',
            'Rock Climbing'
        ]
    },
    CAR_CULTURE: {
        id: 'car',
        label: 'Automotive Culture',
        disciplines: [
            'Tuning',
            'Low Riders',
            'Custom Builds',
            'Car Meets',
            'Restomod',
            'Stance'
        ]
    }
};
exports.ALL_DISCIPLINES = Object.values(exports.SPORT_CATEGORIES).flatMap((c)=>c.disciplines);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/.gemini/antigravity/playground/athlete-forge/packages/shared/dist/data/mock-marketplace-data.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.MARKETPLACE_ATHLETES = void 0;
exports.MARKETPLACE_ATHLETES = [
    {
        id: '1',
        name: 'Sarah Jenkins',
        handle: '@sarah.volleyball',
        sport: 'Volleyball',
        position: 'Outside Hitter',
        avatar: '/sarah-avatar.png',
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
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/.gemini/antigravity/playground/athlete-forge/packages/shared/dist/data/expanded-mock-data.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.EXPANDED_MARKETPLACE_ATHLETES = void 0;
// Helper generator
const NAMES = [
    "Alex",
    "Jordan",
    "Taylor",
    "Casey",
    "Riley",
    "Jamie",
    "Dakota",
    "Cameron",
    "Sam",
    "Morgan",
    "Reese",
    "Quinn",
    "Aiden",
    "Harper",
    "Evelyn",
    "Jack"
];
const LAST_NAMES = [
    "Smith",
    "Johnson",
    "Williams",
    "Brown",
    "Jones",
    "Garcia",
    "Miller",
    "Davis",
    "Rodriguez",
    "Martinez",
    "Hernandez",
    "Lopez",
    "Gonzalez",
    "Wilson"
];
const COUNTRIES = [
    {
        code: 'US',
        flag: '🇺🇸'
    },
    {
        code: 'GB',
        flag: '🇬🇧'
    },
    {
        code: 'FR',
        flag: '🇫🇷'
    },
    {
        code: 'DE',
        flag: '🇩🇪'
    },
    {
        code: 'BR',
        flag: '🇧🇷'
    },
    {
        code: 'ES',
        flag: '🇪🇸'
    },
    {
        code: 'IT',
        flag: '🇮🇹'
    },
    {
        code: 'JP',
        flag: '🇯🇵'
    },
    {
        code: 'CN',
        flag: '🇨🇳'
    },
    {
        code: 'AU',
        flag: '🇦🇺'
    },
    {
        code: 'KE',
        flag: '🇰🇪'
    },
    {
        code: 'JM',
        flag: '🇯🇲'
    },
    {
        code: 'NL',
        flag: '🇳🇱'
    },
    {
        code: 'SE',
        flag: '🇸🇪'
    },
    {
        code: 'NO',
        flag: '🇳🇴'
    },
    {
        code: 'ZA',
        flag: '🇿🇦'
    }
];
// Deterministic Pseudo-Random Number Generator
function createRNG(seedStr) {
    let seed = parseInt(seedStr, 10) || 0;
    return function() {
        seed = (seed * 9301 + 49297) % 233280;
        return seed / 233280;
    };
}
function generateAthlete(id, classification, sport, gender) {
    const rng = createRNG(id);
    const fn = NAMES[Math.floor(rng() * NAMES.length)];
    const ln = LAST_NAMES[Math.floor(rng() * LAST_NAMES.length)];
    const country = COUNTRIES[Math.floor(rng() * COUNTRIES.length)];
    // Position/Event specific logic
    let position = 'Professional';
    if (sport === 'Football') position = [
        'Forward',
        'Midfielder',
        'Defender'
    ][Math.floor(rng() * 3)];
    if (sport === 'Basketball') position = [
        'Guard',
        'Forward',
        'Center'
    ][Math.floor(rng() * 3)];
    // Generic fallback
    if (sport === 'Athletics') position = 'Athlete';
    // Sport-specific Leagues & Events
    let league = undefined;
    if (sport === 'Football') league = [
        'Premier League',
        'La Liga',
        'Serie A',
        'MLS'
    ][Math.floor(rng() * 4)];
    if (sport === 'Basketball') league = [
        'NBA',
        'EuroLeague',
        'G-League'
    ][Math.floor(rng() * 3)];
    if (sport === 'Tennis') league = [
        'ATP Tour',
        'WTA Tour'
    ][Math.floor(rng() * 2)];
    if (sport === 'Rugby') league = [
        'Top 14',
        'Premiership',
        'Super Rugby'
    ][Math.floor(rng() * 3)];
    // Tags & Collections
    const tags = [];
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
        coverImage: 'https://images.unsplash.com/photo-1579952363873-27f3bde9be2e?auto=format&fit=crop&q=80&w=1200',
        flag: country.flag,
        countryCode: country.code,
        age: 18 + Math.floor(rng() * 14),
        height: `${(1.6 + rng() * 0.4).toFixed(2)}m`,
        weight: `${50 + Math.floor(rng() * 60)}kg`,
        socialFollowers: `${(rng() * 4).toFixed(1)}M`,
        monthlyViewers: `${(rng() * 10).toFixed(1)}M`,
        verified: rng() > 0.4,
        brandSponsor: rng() > 0.6 ? [
            'Nike',
            'Adidas',
            'Puma',
            'Under Armour',
            'Red Bull'
        ][Math.floor(rng() * 5)] : undefined,
        ranking: rng() > 0.7 ? `#${Math.floor(rng() * 50)} Global` : undefined,
        gender,
        season: '2024',
        level: rng() > 0.2 ? 'Pro' : 'Amateur',
        classification,
        league,
        tags: tags.length > 0 ? tags : undefined,
        tournaments: rng() > 0.8 ? [
            'Olympics 2024'
        ] : undefined
    };
}
const athletes = [];
let idCounter = 1;
// 1. Aerobic Endurance (Physiological: High VO2Max)
const enduranceSports = [
    'Athletics',
    'Swimming',
    'Athletics',
    'Swimming',
    'Athletics',
    'Swimming'
];
for(let i = 0; i < 12; i++){
    athletes.push(generateAthlete(String(idCounter++), 'Aerobic Endurance', enduranceSports[i % enduranceSports.length], i % 2 === 0 ? 'Male' : 'Female'));
}
// 2. Anaerobic Power (Physiological: ATP-PCr / Glycolytic)
const powerSports = [
    'Athletics',
    'Athletics',
    'Athletics',
    'Athletics',
    'Freestyle Skiing',
    'Athletics'
];
for(let i = 0; i < 12; i++){
    athletes.push(generateAthlete(String(idCounter++), 'Anaerobic Power', powerSports[i % powerSports.length], i % 2 === 0 ? 'Male' : 'Female'));
}
// 3. Maximal Strength (Biomechanical: High Static/Force)
const strengthSports = [
    'Athletics',
    'Athletics',
    'Athletics',
    'Athletics',
    'Athletics',
    'Rugby'
];
for(let i = 0; i < 12; i++){
    athletes.push(generateAthlete(String(idCounter++), 'Maximal Strength', strengthSports[i % strengthSports.length], i % 2 === 0 ? 'Male' : 'Female'));
}
// 4. Agility & Reaction (Biomechanical: Dynamic/Kinematic complexity)
const agilitySports = [
    'Football',
    'Basketball',
    'Tennis',
    'Volleyball',
    'Tennis',
    'Wheelchair Fencing'
];
for(let i = 0; i < 12; i++){
    athletes.push(generateAthlete(String(idCounter++), 'Agility & Reaction', agilitySports[i % agilitySports.length], i % 2 === 0 ? 'Male' : 'Female'));
}
// 5. Precision Control (Biomechanical: Low Dynamic, High Balance/Accuracy)
const precisionSports = [
    'Formula 1',
    'MotoGP',
    'Drifting',
    'Alpine Skiing',
    'Snowboarding',
    'Tennis'
];
for(let i = 0; i < 12; i++){
    athletes.push(generateAthlete(String(idCounter++), 'Precision Control', precisionSports[i % precisionSports.length], i % 2 === 0 ? 'Male' : 'Female'));
}
exports.EXPANDED_MARKETPLACE_ATHLETES = athletes;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/.gemini/antigravity/playground/athlete-forge/packages/shared/dist/data/global-athlete-db.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.GLOBAL_ATHLETE_DB = void 0;
const FIRST_NAMES = [
    "James",
    "John",
    "Robert",
    "Michael",
    "William",
    "David",
    "Richard",
    "Joseph",
    "Thomas",
    "Charles",
    "Christopher",
    "Daniel",
    "Matthew",
    "Anthony",
    "Donald",
    "Mark",
    "Paul",
    "Steven",
    "Andrew",
    "Kenneth",
    "Olivia",
    "Emma",
    "Ava",
    "Sophia",
    "Isabella",
    "Charlotte",
    "Amelia",
    "Mia",
    "Harper",
    "Evelyn",
    "Abigail",
    "Emily",
    "Ella",
    "Elizabeth",
    "Camila",
    "Luna",
    "Sofia",
    "Avery",
    "Mila",
    "Aria",
    "Mohammed",
    "Ali",
    "Fatima",
    "Zara",
    "Wei",
    "Li",
    "Hiroshi",
    "Yuki",
    "Sven",
    "Lars"
];
const LAST_NAMES = [
    "Smith",
    "Johnson",
    "Williams",
    "Jones",
    "Brown",
    "Davis",
    "Miller",
    "Wilson",
    "Moore",
    "Taylor",
    "Anderson",
    "Thomas",
    "Jackson",
    "White",
    "Harris",
    "Martin",
    "Thompson",
    "Garcia",
    "Martinez",
    "Robinson",
    "Lee",
    "Kim",
    "Chen",
    "Wang",
    "Singh",
    "Patel",
    "Nguyen",
    "Yamamoto",
    "Tanaka",
    "Silva",
    "Santos",
    "Ferrari",
    "Rossi",
    "Müller",
    "Schmidt",
    "Dubois",
    "Moreau",
    "Novak",
    "Ivanov",
    "Popov"
];
const COUNTRIES = [
    {
        code: 'US',
        flag: '🇺🇸'
    },
    {
        code: 'GB',
        flag: '🇬🇧'
    },
    {
        code: 'FR',
        flag: '🇫🇷'
    },
    {
        code: 'DE',
        flag: '🇩🇪'
    },
    {
        code: 'BR',
        flag: '🇧🇷'
    },
    {
        code: 'ES',
        flag: '🇪🇸'
    },
    {
        code: 'IT',
        flag: '🇮🇹'
    },
    {
        code: 'JP',
        flag: '🇯🇵'
    },
    {
        code: 'CN',
        flag: '🇨🇳'
    },
    {
        code: 'AU',
        flag: '🇦🇺'
    },
    {
        code: 'KE',
        flag: '🇰🇪'
    },
    {
        code: 'JM',
        flag: '🇯🇲'
    },
    {
        code: 'NL',
        flag: '🇳🇱'
    },
    {
        code: 'SE',
        flag: '🇸🇪'
    },
    {
        code: 'NO',
        flag: '🇳🇴'
    },
    {
        code: 'ZA',
        flag: '🇿🇦'
    },
    {
        code: 'AR',
        flag: '🇦🇷'
    },
    {
        code: 'IN',
        flag: '🇮🇳'
    },
    {
        code: 'MX',
        flag: '🇲🇽'
    },
    {
        code: 'KR',
        flag: '🇰🇷'
    },
    {
        code: 'NG',
        flag: '🇳🇬'
    },
    {
        code: 'EG',
        flag: '🇪🇬'
    },
    {
        code: 'SA',
        flag: '🇸🇦'
    },
    {
        code: 'AE',
        flag: '🇦🇪'
    }
];
const SPORTS_CONFIG = {
    'Football': {
        positions: [
            'Forward',
            'Midfielder',
            'Defender',
            'Goalkeeper'
        ],
        leagues: [
            'Premier League',
            'La Liga',
            'Serie A',
            'Bundesliga',
            'Ligue 1',
            'MLS',
            'Brasileirão',
            'Saudi Pro League'
        ],
        cover: 'https://images.unsplash.com/photo-1517466787929-bc90951d6dbb?auto=format&fit=crop&q=80&w=1200'
    },
    'Basketball': {
        positions: [
            'Point Guard',
            'Shooting Guard',
            'Small Forward',
            'Power Forward',
            'Center'
        ],
        leagues: [
            'NBA',
            'WNBA',
            'EuroLeague',
            'CBA',
            'NBL'
        ],
        cover: 'https://images.unsplash.com/photo-1546519638-68e109498ee3?auto=format&fit=crop&q=80&w=1200'
    },
    'Tennis': {
        positions: [
            'Singles Specialist',
            'Doubles Specialist',
            'Baseline Aggressor'
        ],
        leagues: [
            'ATP Tour',
            'WTA Tour',
            'ITF Circuit'
        ],
        cover: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&q=80&w=1200'
    },
    'F1': {
        positions: [
            'Driver',
            'Reserve Driver',
            'Academy Driver'
        ],
        leagues: [
            'Formula 1',
            'Formula 2',
            'IndyCar',
            'WEC'
        ],
        cover: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80&w=1200'
    },
    'Cricket': {
        positions: [
            'Batsman',
            'Bowler (Pace)',
            'Bowler (Spin)',
            'All-Rounder',
            'Wicket-Keeper'
        ],
        leagues: [
            'IPL',
            'The Ashes',
            'Big Bash League',
            'T20 Blast'
        ],
        cover: 'https://images.unsplash.com/photo-1531415074981-d27a83097156?auto=format&fit=crop&q=80&w=1200'
    },
    'Rugby': {
        positions: [
            'Forward',
            'Back',
            'Fly-half',
            'Scrum-half'
        ],
        leagues: [
            'Six Nations',
            'Super Rugby',
            'Top 14',
            'Premiership'
        ],
        cover: 'https://images.unsplash.com/photo-1628891435256-3f71d5e68371?auto=format&fit=crop&q=80&w=1200'
    },
    'eSports': {
        positions: [
            'IGL',
            'Entry Fragger',
            'AWPer',
            'Support',
            'Mid',
            'Carry'
        ],
        leagues: [
            'LEC',
            'LCS',
            'LCK',
            'Valorant Champions Tour',
            'CS Major'
        ],
        cover: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1200'
    },
    'MMA': {
        positions: [
            'Striker',
            'Grappler',
            'Wrestler',
            'BJJ Specialist'
        ],
        leagues: [
            'UFC',
            'Bellator',
            'PFL',
            'ONE Championship'
        ],
        cover: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=1200'
    },
    'Golf': {
        positions: [
            'Professional',
            'Amateur'
        ],
        leagues: [
            'PGA Tour',
            'LIV Golf',
            'DP World Tour',
            'LPGA'
        ],
        cover: 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&q=80&w=1200'
    },
    'Baseball': {
        positions: [
            'Pitcher',
            'Catcher',
            'Infielder',
            'Outfielder'
        ],
        leagues: [
            'MLB',
            'NPB',
            'KBO'
        ],
        cover: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&q=80&w=1200'
    }
};
// ... add more if needed, but this covers "Every Sport" for a mock reasonably well
function createRNG(seedStr) {
    let seed = 0;
    for(let i = 0; i < seedStr.length; i++)seed += seedStr.charCodeAt(i);
    return function() {
        seed = (seed * 9301 + 49297) % 233280;
        return seed / 233280;
    };
}
function generateGlobalAthlete(id) {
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
        sport: sport,
        position: config.positions[Math.floor(rng() * config.positions.length)],
        avatar: `https://i.pravatar.cc/150?u=${id}`,
        coverImage: config.cover,
        flag: country.flag,
        countryCode: country.code,
        age: 16 + Math.floor(rng() * 20),
        height: `${(1.6 + rng() * 0.5).toFixed(2)}m`,
        weight: `${50 + Math.floor(rng() * 60)}kg`,
        socialFollowers: `${(rng() * 15).toFixed(1)}M`,
        monthlyViewers: `${(rng() * 30).toFixed(1)}M`,
        verified: rng() > 0.7,
        brandSponsor: rng() > 0.8 ? [
            'Nike',
            'Adidas',
            'Red Bull',
            'Puma',
            'Visa'
        ][Math.floor(rng() * 5)] : undefined,
        ranking: rng() > 0.8 ? `#${Math.floor(rng() * 100)} Global` : undefined,
        gender,
        season: '2025',
        level: rng() > 0.3 ? 'Pro' : 'Semipro',
        classification: 'Agility & Reaction',
        league: config.leagues[Math.floor(rng() * config.leagues.length)],
        team: `Club ${String.fromCharCode(65 + Math.floor(rng() * 26))}${Math.floor(rng() * 100)}`,
        marketValue: Math.floor(rng() * 50000000) + 50000
    };
}
// Generate 500 Athletes
exports.GLOBAL_ATHLETE_DB = Array.from({
    length: 500
}, (_, i)=>generateGlobalAthlete(String(i + 1000)));
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/.gemini/antigravity/playground/athlete-forge/packages/shared/dist/services/scout-service.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.ScoutService = void 0;
const global_athlete_db_1 = __turbopack_context__.r("[project]/.gemini/antigravity/playground/athlete-forge/packages/shared/dist/data/global-athlete-db.js [app-client] (ecmascript)");
const expanded_mock_data_1 = __turbopack_context__.r("[project]/.gemini/antigravity/playground/athlete-forge/packages/shared/dist/data/expanded-mock-data.js [app-client] (ecmascript)");
class ScoutService {
    static isValidUUID(id) {
        return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
    }
    static getMockAthlete(athleteId) {
        const allMockAthletes = [
            ...expanded_mock_data_1.EXPANDED_MARKETPLACE_ATHLETES,
            ...global_athlete_db_1.GLOBAL_ATHLETE_DB
        ];
        return allMockAthletes.find((a)=>a.id === athleteId);
    }
    /**
     * core business logic for adding a target when in Mock Mode.
     * Persistence (Cookies/AsyncStorage) is handled by the consumer.
     */ static createMockTarget(athleteId, notes = "", existingTargets) {
        // Check if already exists
        if (existingTargets.some((t)=>t.athlete_id === athleteId)) {
            return {
                success: false,
                message: "Athlete is already in your targets."
            };
        }
        const athleteData = this.getMockAthlete(athleteId);
        if (!athleteData) return {
            success: false,
            error: "Athlete not found."
        };
        const newTarget = {
            id: `mock-target-${Date.now()}`,
            athlete_id: athleteId,
            scout_id: "mock-scout-user",
            status: "contacted",
            notes: notes,
            created_at: new Date().toISOString(),
            athlete: {
                id: athleteData.id,
                username: athleteData.handle ? athleteData.handle.replace('@', '') : `user${athleteData.id}`,
                full_name: athleteData.name,
                avatar_url: athleteData.avatar,
                sport: athleteData.sport,
                location: athleteData.countryCode || "Global",
                role: "athlete"
            }
        };
        return {
            success: true,
            message: "Athlete added to targets (Mock).",
            data: newTarget
        };
    }
}
exports.ScoutService = ScoutService;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/.gemini/antigravity/playground/athlete-forge/packages/shared/dist/index.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __createBinding = /*TURBOPACK member replacement*/ __turbopack_context__.e && /*TURBOPACK member replacement*/ __turbopack_context__.e.__createBinding || (Object.create ? function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = {
            enumerable: true,
            get: function() {
                return m[k];
            }
        };
    }
    Object.defineProperty(o, k2, desc);
} : function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
});
var __exportStar = /*TURBOPACK member replacement*/ __turbopack_context__.e && /*TURBOPACK member replacement*/ __turbopack_context__.e.__exportStar || function(m, exports1) {
    for(var p in m)if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports1, p)) __createBinding(exports1, m, p);
};
Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.SHARED_CONSTANT = void 0;
exports.SHARED_CONSTANT = "Hello from Shared Package";
__exportStar(__turbopack_context__.r("[project]/.gemini/antigravity/playground/athlete-forge/packages/shared/dist/types.js [app-client] (ecmascript)"), exports);
__exportStar(__turbopack_context__.r("[project]/.gemini/antigravity/playground/athlete-forge/packages/shared/dist/data/sport-categories.js [app-client] (ecmascript)"), exports);
__exportStar(__turbopack_context__.r("[project]/.gemini/antigravity/playground/athlete-forge/packages/shared/dist/data/mock-marketplace-data.js [app-client] (ecmascript)"), exports);
__exportStar(__turbopack_context__.r("[project]/.gemini/antigravity/playground/athlete-forge/packages/shared/dist/data/expanded-mock-data.js [app-client] (ecmascript)"), exports);
__exportStar(__turbopack_context__.r("[project]/.gemini/antigravity/playground/athlete-forge/packages/shared/dist/data/global-athlete-db.js [app-client] (ecmascript)"), exports);
__exportStar(__turbopack_context__.r("[project]/.gemini/antigravity/playground/athlete-forge/packages/shared/dist/services/scout-service.js [app-client] (ecmascript)"), exports);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_gemini_antigravity_playground_athlete-forge_packages_shared_dist_2371979d._.js.map