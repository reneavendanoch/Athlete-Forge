import { SportDiscipline } from "@/features/sports/data/sport-categories";

export interface Team {
    name: string;
    logo?: string; // URL or emoji for now
    score?: number | string; // number for points, string for tennis sets like "6-4, 6-2"
    isWinner?: boolean;
}

export interface GlobalEvent {
    id: string;
    title: string; // "Team A vs Team B" (fallback)
    league: string;
    organizationType: 'federation' | 'league' | 'association' | 'club';
    federation?: string;
    sport: SportDiscipline;
    location: string;
    coordinates?: [number, number]; // Made optional
    date: string;
    dateObj: Date;
    status: 'live' | 'upcoming' | 'completed';
    importance: 'normal' | 'high' | 'mega';

    // Match Specifics
    homeTeam?: Team;
    awayTeam?: Team;
    matchTime?: string; // "32'", "FT", "14:00", "Q4 2:00"
    period?: string; // "1st Half", "2nd Set", "Final"

    // Metadata
    description?: string;
    purchaseUrl?: string;
    viewers?: string;
    ticketPriceFrom?: number;
    ticketStatus?: 'available' | 'sold_out' | 'coming_soon' | 'waitlist';
}

export const GLOBAL_EVENTS: GlobalEvent[] = [
    // --- FEDERATIONS (FIFA, UEFA) ---
    {
        id: 'ev-fifa-001',
        title: "World Cup 2026 Opening Match",
        league: "World Cup",
        organizationType: 'federation',
        federation: "FIFA",
        sport: "Football",
        location: "Azteca Stadium, Mexico City",
        date: "Jun 11, 2026",
        dateObj: new Date('2026-06-11'),
        status: 'upcoming',
        importance: 'mega',
        matchTime: "12:00 PM CST",
        homeTeam: { name: "Mexico", logo: "🇲🇽" },
        awayTeam: { name: "TBD", logo: "🏳️" },
        description: "The opening match of the 23rd FIFA World Cup, featuring the host nation Mexico. Experience the electric atmosphere of the Azteca.",
        purchaseUrl: "https://www.fifa.com/tickets",
        ticketPriceFrom: 450,
        ticketStatus: 'coming_soon'
    },
    {
        id: 'ev-uefa-002',
        title: "Champions League Final 2025",
        league: "Champions League",
        organizationType: 'federation',
        federation: "UEFA",
        sport: "Football",
        location: "Allianz Arena, Munich",
        date: "May 31, 2025",
        dateObj: new Date('2025-05-31'),
        status: 'upcoming',
        importance: 'mega',
        matchTime: "20:00 CET",
        homeTeam: { name: "Finalist A", logo: "🛡️" },
        awayTeam: { name: "Finalist B", logo: "🛡️" },
        description: "The pinnacle of European club football. Witness the best teams in Europe compete for the most prestigious trophy.",
        purchaseUrl: "https://www.uefa.com/tickets",
        ticketPriceFrom: 300,
        ticketStatus: 'waitlist'
    },

    // --- ASSOCIATIONS (IOC, ITF) ---
    {
        id: 'ev-oly-001',
        title: "LA 2028 Opening Ceremony",
        league: "Olympic Games",
        organizationType: 'association',
        federation: "IOC",
        sport: "Olympic Sports",
        location: "SoFi Stadium, Los Angeles",
        date: "Jul 14, 2028",
        dateObj: new Date('2028-07-14'),
        status: 'upcoming',
        importance: 'mega',
        matchTime: "19:00 PST",
        description: "The Games of the XXXIV Olympiad return to Los Angeles. A celebration of global unity and athletic excellence.",
        purchaseUrl: "https://olympics.com/tickets",
        ticketStatus: 'coming_soon'
    },
    {
        id: 'ev-wimb-001',
        title: "Wimbledon Men's Final",
        league: "Wimbledon",
        organizationType: 'association',
        federation: "ITF",
        sport: "Tennis",
        location: "Centre Court, London",
        date: "Jul 13, 2025",
        dateObj: new Date('2025-07-13'),
        status: 'upcoming',
        importance: 'mega',
        matchTime: "14:00 BST",
        homeTeam: { name: "Alcaraz", logo: "🇪🇸" },
        awayTeam: { name: "Sinner", logo: "🇮🇹" },
        description: "The oldest tennis tournament in the world. Strawberries, cream, and world-class tennis on grass.",
        purchaseUrl: "https://tickets.wimbledon.com",
        ticketPriceFrom: 2000,
        ticketStatus: 'waitlist'
    },

    // --- LEAGUES (Premier League, NBA, F1) ---
    {
        id: 'ev-pl-001',
        title: "Man City vs Liverpool",
        league: "Premier League",
        organizationType: 'league',
        federation: "FA",
        sport: "Football",
        location: "Etihad Stadium, Manchester",
        date: "Today",
        dateObj: new Date(),
        status: 'live',
        importance: 'mega',
        matchTime: "74'",
        period: "2nd Half",
        homeTeam: { name: "Man City", score: 2, logo: "🔵" },
        awayTeam: { name: "Liverpool", score: 2, logo: "🔴" },
        description: "A crucial title decider match between the two giants of English football.",
        purchaseUrl: "https://tickets.mancity.com",
        viewers: "8.4M",
        ticketStatus: 'sold_out'
    },
    {
        id: 'ev-nba-001',
        title: "Lakers vs Warriors",
        league: "NBA",
        organizationType: 'league',
        federation: "USA Basketball",
        sport: "Basketball",
        location: "Chase Center, SF",
        date: "Today",
        dateObj: new Date(),
        status: 'live',
        importance: 'high',
        matchTime: "4:12",
        period: "Q4",
        homeTeam: { name: "Warriors", score: 112, logo: "🌉" },
        awayTeam: { name: "Lakers", score: 108, logo: "💜" },
        description: "Western conference rivals clash in a high-stakes regular season matchup.",
        purchaseUrl: "https://www.nba.com/tickets",
        ticketStatus: 'sold_out'
    },
    {
        id: 'ev-f1-001',
        title: "Monaco Grand Prix",
        league: "Formula 1",
        organizationType: 'league',
        federation: "FIA",
        sport: "Motorsport",
        location: "Circuit de Monaco, Monte Carlo",
        date: "May 25, 2025",
        dateObj: new Date('2025-05-25'),
        status: 'upcoming',
        importance: 'mega',
        matchTime: "15:00 CET",
        description: "The jewel in the F1 crown. Glamour, history, and the ultimate test of driver skill on the streets of Monaco.",
        purchaseUrl: "https://tickets.formula1.com",
        ticketPriceFrom: 600,
        ticketStatus: 'available'
    }
];

export const LEAGUES = [
    { id: 'lea-olympics', name: 'Olympics', color: 'bg-blue-500' },
    { id: 'lea-fifa', name: 'FIFA', color: 'bg-green-500' },
    { id: 'lea-nba', name: 'NBA', color: 'bg-orange-500' },
    { id: 'lea-f1', name: 'Formula 1', color: 'bg-red-600' },
    { id: 'lea-atp', name: 'ATP/WTA', color: 'bg-yellow-500' },
    { id: 'lea-ufc', name: 'UFC', color: 'bg-stone-800' },
];
