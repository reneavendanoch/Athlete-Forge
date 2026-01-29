
export interface Federation {
    id: string;
    name: string;
    logo: string; // simple emoji or initials for mock
    region: string;
}

export interface Club {
    id: string;
    name: string;
    logo: string;
    league: string;
    memberCount: string;
}

export const SPORT_ECOSYSTEM: Record<string, { federations: Federation[], clubs: Club[] }> = {
    'soccer': {
        federations: [
            { id: 'fifa', name: 'FIFA', logo: '⚽️', region: 'Global' },
            { id: 'uefa', name: 'UEFA', logo: '🇪🇺', region: 'Europe' },
            { id: 'conmebol', name: 'CONMEBOL', logo: '🌎', region: 'South America' }
        ],
        clubs: [
            { id: 'rm', name: 'Real Madrid', logo: '👑', league: 'La Liga', memberCount: '45 Athletes' },
            { id: 'mci', name: 'Manchester City', logo: '🦈', league: 'Premier League', memberCount: '32 Athletes' },
            { id: 'bay', name: 'Bayern Munich', logo: '🔴', league: 'Bundesliga', memberCount: '28 Athletes' },
            { id: 'psg', name: 'PSG', logo: '🇫🇷', league: 'Ligue 1', memberCount: '30 Athletes' }
        ]
    },
    'basketball': {
        federations: [
            { id: 'fiba', name: 'FIBA', logo: '🏀', region: 'Global' },
            { id: 'nba', name: 'NBA', logo: '🇺🇸', region: 'North America' }
        ],
        clubs: [
            { id: 'lal', name: 'LA Lakers', logo: '💜', league: 'NBA', memberCount: '15 Athletes' },
            { id: 'gsw', name: 'Golden State', logo: '🌉', league: 'NBA', memberCount: '14 Athletes' },
            { id: 'rmb', name: 'Real Madrid Bch', logo: '🇪🇸', league: 'EuroLeague', memberCount: '18 Athletes' }
        ]
    },
    'tennis': {
        federations: [
            { id: 'itf', name: 'ITF', logo: '🎾', region: 'Global' },
            { id: 'atp', name: 'ATP', logo: '🚹', region: 'Men\'s Pro' },
            { id: 'wta', name: 'WTA', logo: '🚺', region: 'Women\'s Pro' }
        ],
        clubs: [
            { id: 'nadal', name: 'Rafa Nadal Academy', logo: '🇪🇸', league: 'Academy', memberCount: '120 Athletes' },
            { id: 'img', name: 'IMG Academy', logo: '🇺🇸', league: 'Academy', memberCount: '250 Athletes' }
        ]
    },
    'cycling': {
        federations: [
            { id: 'uci', name: 'UCI', logo: '🚴', region: 'Global' },
        ],
        clubs: [
            { id: 'ineos', name: 'Ineos Grenadiers', logo: '🇬🇧', league: 'WorldTour', memberCount: '28 Riders' },
            { id: 'visma', name: 'Visma Lease a Bike', logo: '🇳🇱', league: 'WorldTour', memberCount: '27 Riders' }
        ]
    }
    // Fallback generic
};

export const getEcosystem = (sportSlug: string) => {
    // Return specific or generic mock
    return SPORT_ECOSYSTEM[sportSlug] || {
        federations: [
            { id: 'intl', name: `Intl. ${sportSlug.charAt(0).toUpperCase() + sportSlug.slice(1)} Fed`, logo: '🌍', region: 'Global' },
            { id: 'nat', name: `National ${sportSlug.charAt(0).toUpperCase() + sportSlug.slice(1)} Assoc`, logo: '🇺🇸', region: 'National' }
        ],
        clubs: [
            { id: 'c1', name: 'Elite Club A', logo: '🏆', league: 'Pro League', memberCount: '24 Athletes' },
            { id: 'c2', name: 'Pro Team B', logo: '⚡️', league: 'premier Div', memberCount: '18 Athletes' },
            { id: 'c3', name: 'Academy C', logo: '🎓', league: 'Development', memberCount: '150 Athletes' }
        ]
    };
};
