
export interface Alumni {
    id: string;
    name: string;
    avatar: string;
    currentClub: string;
    currentLeague: string;
    marketValue: number;
    yearsAtClub: number; // Duration spent at our club
    formationPercentage: number; // Calculated FIFA right (approx)
    status: 'active' | 'retired';
}

export interface SolidarityClaim {
    id: string;
    athleteId: string;
    athleteName: string;
    transferFrom: string;
    transferTo: string;
    transferAmount: number;
    transferDate: string;
    claimAmount: number; // our cut
    status: 'pending' | 'submitted' | 'collected' | 'disputed';
    scoutInvolved?: string; // name of scout who originally brought them
}

export interface DealOffer {
    id: string;
    athleteId: string;
    athleteName: string;
    fromClub: string;
    amount: number;
    type: 'transfer' | 'loan';
    date: string;
    status: 'negotiating' | 'rejected' | 'accepted';
}

export const CLUB_ALUMNI: Alumni[] = [
    {
        id: 'al-1',
        name: 'Lucas Silva',
        avatar: 'https://images.unsplash.com/photo-1542103749-8ef59b94f47e?q=80&w=200&auto=format&fit=crop',
        currentClub: 'Real Madrid',
        currentLeague: 'La Liga',
        marketValue: 85000000,
        yearsAtClub: 4, // trained from 12-16
        formationPercentage: 2.0, // 0.5% per year approx
        status: 'active'
    },
    {
        id: 'al-2',
        name: 'Marcus Rashford', // Mock example
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop',
        currentClub: 'Man Utd',
        currentLeague: 'Premier League',
        marketValue: 60000000,
        yearsAtClub: 2,
        formationPercentage: 1.0,
        status: 'active'
    },
    {
        id: 'al-3',
        name: 'Pedri G.',
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop',
        currentClub: 'FC Barcelona',
        currentLeague: 'La Liga',
        marketValue: 120000000,
        yearsAtClub: 1,
        formationPercentage: 0.5,
        status: 'active'
    }
];

export const PENDING_CLAIMS: SolidarityClaim[] = [
    {
        id: 'cl-1',
        athleteId: 'al-1',
        athleteName: 'Lucas Silva',
        transferFrom: 'Benfica',
        transferTo: 'Real Madrid',
        transferAmount: 65000000,
        transferDate: '2024-06-15',
        claimAmount: 1300000, // 2% of 65M
        status: 'pending',
        scoutInvolved: 'Jorge Mendes'
    },
    {
        id: 'cl-2',
        athleteId: 'al-4',
        athleteName: 'Enzo Fernandez',
        transferFrom: 'River Plate',
        transferTo: 'Benfica',
        transferAmount: 18000000,
        transferDate: '2023-01-10',
        claimAmount: 90000,
        status: 'collected',
        scoutInvolved: 'Regional Scout A'
    }
];

export const ACTIVE_DEALS: DealOffer[] = [
    {
        id: 'off-1',
        athleteId: 'at-1', // Corresponds to mocked current athlete
        athleteName: 'Sarah Jenkins',
        fromClub: 'Chelsea FC Women',
        amount: 150000,
        type: 'transfer',
        date: '2025-01-05',
        status: 'negotiating'
    }
];
