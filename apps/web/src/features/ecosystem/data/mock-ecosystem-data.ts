

export interface Club {
    id: string;
    name: string;
    league: string;
    country: string;
    logo: string;
    founded?: string;
    description?: string;
    colors?: { primary: string; secondary: string };
    banner?: string;
    gallery?: string[];
    videos?: { id: string; title: string; thumbnail: string; date: string; duration: string }[];
    sportType?: string;
    socials?: { platform: string; link: string; handle: string }[];
}

export interface Scout {
    id: string;
    name: string;
    agency: string;
    focus: string[]; // e.g. ["Strikers", "South America"]
    avatar: string;
}

export interface Location {
    id: string;
    city: string;
    country: string;
    coordinates: [number, number];
}

export const CLUBS: Club[] = [
    {
        id: 'c-thunder',
        name: 'Thunder FC',
        league: 'Premier League',
        country: 'UK',
        logo: '/assets/clubs/thunder.png',
        banner: '/assets/clubs/banners/thunder.png',
        founded: '1894',
        sportType: 'Football',
        description: 'Global powerhouse known for high-tempo attacking football and a world-class academy facility.',
        colors: { primary: '#3b82f6', secondary: '#1e3a8a' }, // Blue
        socials: [
            { platform: 'instagram', link: '#', handle: '@thunderfc' },
            { platform: 'twitter', link: '#', handle: '@ThunderFC' },
            { platform: 'youtube', link: '#', handle: 'ThunderTV' },
            { platform: 'website', link: '#', handle: 'thunderfc.com' },
        ],
        gallery: [
            'https://images.unsplash.com/photo-1522778119026-d647f0565c71?auto=format&fit=crop&q=80&w=1200',
            'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&q=80&w=1200',
            'https://images.unsplash.com/photo-1577471488278-161db386558e?auto=format&fit=crop&q=80&w=1200'
        ],
        videos: [
            { id: 'v1', title: 'Season Highlights 2024', thumbnail: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=800', date: '2024-12-01', duration: '12:34' },
            { id: 'v2', title: 'Academy Training Session', thumbnail: 'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&q=80&w=800', date: '2024-11-28', duration: '4:20' }
        ]
    },
    {
        id: 'c-atlas',
        name: 'Atlas Academy',
        league: 'Liga Portugal',
        country: 'Portugal',
        logo: '/assets/clubs/atlas.png',
        banner: '/assets/clubs/banners/atlas.png',
        founded: '1921',
        sportType: 'Football',
        description: 'Famous for developing elite talent. The "Formation Factory" of Europe.',
        colors: { primary: '#ef4444', secondary: '#991b1b' }, // Red
        socials: [
            { platform: 'instagram', link: '#', handle: '@atlas_academy' },
            { platform: 'website', link: '#', handle: 'atlas.pt' }
        ]
    },
    { id: 'c3', name: 'Flamengo', league: 'Brasileirão', country: 'Brazil', logo: '/assets/clubs/flamengo.png', sportType: 'Football' },
    { id: 'c4', name: 'Red Bull Racing', league: 'Formula 1', country: 'Austria', logo: '/assets/clubs/redbull.png', sportType: 'Motorsport' },
    { id: 'c5', name: 'Lakers', league: 'NBA', country: 'USA', logo: '/assets/clubs/lakers.png', sportType: 'Basketball' },
];

export const SCOUTS: Scout[] = [
    { id: 's1', name: 'Jorge Mendes', agency: 'Gestifute', focus: ['Europe', 'Elite Talent'], avatar: 'https://i.pravatar.cc/150?u=jorge' },
    { id: 's2', name: 'Juni Calafat', agency: 'Real Madrid', focus: ['South America', 'Young Stars'], avatar: 'https://i.pravatar.cc/150?u=juni' },
    { id: 's3', name: 'Michael Edwards', agency: 'Independent', focus: ['Data Analytics', 'Undervalued'], avatar: 'https://i.pravatar.cc/150?u=michael' },
];

export const LOCATIONS: Location[] = [
    { id: 'l1', city: 'London', country: 'UK', coordinates: [51.5074, -0.1278] },
    { id: 'l2', city: 'São Paulo', country: 'Brazil', coordinates: [-23.5505, -46.6333] },
    { id: 'l3', city: 'New York', country: 'USA', coordinates: [40.7128, -74.0060] },
    { id: 'l4', city: 'Tokyo', country: 'Japan', coordinates: [35.6762, 139.6503] },
];
