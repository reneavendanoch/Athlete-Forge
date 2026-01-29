export const SPORT_CATEGORIES = {
    STANDARD: {
        id: 'std',
        label: 'Standard Sports',
        disciplines: [
            'Football', 'Basketball', 'Tennis', 'Volleyball',
            'Rugby', 'Baseball', 'Table Tennis', 'Swimming', 'Athletics'
        ]
    },
    WINTER: {
        id: 'wnt',
        label: 'Winter Sports',
        disciplines: [
            'Alpine Skiing', 'Freestyle Skiing', 'Snowboarding',
            'Ice Hockey', 'Figure Skating', 'Biathlon', 'Curling', 'Ski Jumping'
        ]
    },
    MOTORSPORT: {
        id: 'moto',
        label: 'Motorsport',
        disciplines: [
            'Formula 1', 'NASCAR', 'MotoGP', 'WRC (Rally)',
            'IndyCar', 'Endurance Racing', 'Karting', 'Drag Racing',
            'Drifting', 'Motocross', 'Supersteps', 'Monster Trucks'
        ]
    },
    WATER_MOTOR: {
        id: 'h2o-moto',
        label: 'Water Motorsport',
        disciplines: [
            'F1 Powerboat', 'Jet Ski Racing', 'Offshore Powerboat',
            'SailGP', 'America\'s Cup', 'Hydroplane'
        ]
    },
    ADAPTIVE: {
        id: 'para',
        label: 'Paralympics & Adaptive',
        disciplines: [
            'Wheelchair Basketball', 'Para Athletics', 'Para Swimming',
            'Sitting Volleyball', 'Wheelchair Rugby', 'Para Cycling',
            'Boccia', 'Goalball', 'Para Ice Hockey', 'Wheelchair Fencing'
        ]
    },
    EXTREME: {
        id: 'xtrm',
        label: 'Extreme & Action',
        disciplines: [
            'Skateboarding', 'BMX', 'Surfing', 'Parachuting',
            'Base Jumping', 'Parkour', 'Rock Climbing'
        ]
    },
    CAR_CULTURE: {
        id: 'car',
        label: 'Automotive Culture',
        disciplines: [
            'Tuning', 'Low Riders', 'Custom Builds',
            'Car Meets', 'Restomod', 'Stance'
        ]
    }
} as const;

export type SportCategory = keyof typeof SPORT_CATEGORIES;
export type SportDiscipline = typeof SPORT_CATEGORIES[SportCategory]['disciplines'][number];

export const ALL_DISCIPLINES = Object.values(SPORT_CATEGORIES).flatMap(c => c.disciplines);
