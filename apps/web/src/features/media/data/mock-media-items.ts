export type MediaType = 'video' | 'podcast' | 'social' | 'article';

export interface MediaItem {
    id: string;
    type: MediaType;
    title: string;
    athlete: string;
    athleteImage: string;
    thumbnail: string;
    duration?: string;
    views: string;
    platform: 'youtube' | 'spotify' | 'instagram' | 'twitter' | 'web';
    date: string;
    tags: string[];
}

export const MEDIA_ITEMS: MediaItem[] = [
    {
        id: '1',
        type: 'video',
        title: 'Day in the Life: Pre-Season Training Camp',
        athlete: 'Sarah Jenkins',
        athleteImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150',
        thumbnail: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=600&h=400',
        duration: '14:20',
        views: '125K',
        platform: 'youtube',
        date: '2 days ago',
        tags: ['Lifestyle', 'Training']
    },
    {
        id: '2',
        type: 'podcast',
        title: 'Ep. 42: Mental Resilience with Marcus Chen',
        athlete: 'The Athlete Mindset',
        athleteImage: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=150&h=150',
        thumbnail: 'https://images.unsplash.com/photo-1478737270239-2f02b77ac618?auto=format&fit=crop&q=80&w=600&h=400',
        duration: '45:00',
        views: '42K',
        platform: 'spotify',
        date: '1 week ago',
        tags: ['Business', 'Mental Health']
    },
    {
        id: '3',
        type: 'social',
        title: 'New Kit Drop ⚡️ #FitCheck',
        athlete: 'James Rodriquez',
        athleteImage: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&q=80&w=150&h=150',
        thumbnail: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=400&h=600',
        views: '850K',
        platform: 'instagram',
        date: '5 hours ago',
        tags: ['Fashion', 'Lifestyle']
    },
    {
        id: '4',
        type: 'article',
        title: 'Why Sarah Jenkins is the Next Big Thing in Volleyball',
        athlete: 'Sports Illustrated',
        athleteImage: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=150&h=150',
        thumbnail: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?auto=format&fit=crop&q=80&w=600&h=400',
        views: '12K Reads',
        platform: 'web',
        date: 'Just now',
        tags: ['News', 'Analysis']
    },
    {
        id: '5',
        type: 'video',
        title: 'My Supplement Routine Explained',
        athlete: 'David Okafor',
        athleteImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150',
        thumbnail: 'https://images.unsplash.com/photo-1544367563-12123d896889?auto=format&fit=crop&q=80&w=600&h=400',
        duration: '8:45',
        views: '56K',
        platform: 'youtube',
        date: '3 days ago',
        tags: ['Health', 'Nutrition']
    },
    {
        id: '6',
        type: 'social',
        title: 'Championship Mood 🏆',
        athlete: 'Elena Korbut',
        athleteImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150',
        thumbnail: 'https://images.unsplash.com/photo-1628891435256-3f71abf30fb1?auto=format&fit=crop&q=80&w=600&h=800',
        views: '1.2M',
        platform: 'twitter',
        date: '1 hour ago',
        tags: ['Competition', 'Awards']
    },
    {
        id: '7',
        type: 'video',
        title: 'Tactical Analysis: U19 Finals',
        athlete: 'Coach Mike',
        athleteImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150&h=150',
        thumbnail: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=600&h=400',
        duration: '22:10',
        views: '8K',
        platform: 'youtube',
        date: '1 day ago',
        tags: ['Coaching', 'Tactics']
    },
    {
        id: '8',
        type: 'social',
        title: 'Fan Meetup in London! 🇬🇧',
        athlete: 'Marcus Chen',
        athleteImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150',
        thumbnail: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=600&h=800',
        views: '250K',
        platform: 'instagram',
        date: '4 hours ago',
        tags: ['Events', 'Community']
    },
    {
        id: '9',
        type: 'video',
        title: 'Setup Tour: Streaming & Gaming Rig',
        athlete: 'Lucas Silva',
        athleteImage: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150&h=150',
        thumbnail: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&q=80&w=600&h=400',
        duration: '18:30',
        views: '540K',
        platform: 'youtube',
        date: '1 week ago',
        tags: ['Gaming', 'Lifestyle']
    },
    {
        id: '10',
        type: 'podcast',
        title: 'Investing in Startups as an Athlete',
        athlete: 'The Business Athlete',
        athleteImage: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&q=80&w=150&h=150',
        thumbnail: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=600&h=400',
        duration: '55:00',
        views: '15K',
        platform: 'spotify',
        date: '3 days ago',
        tags: ['Business', 'Finance']
    },
    {
        id: '11',
        type: 'social',
        title: 'Off-Season Vacation Vibes 🌴',
        athlete: 'Sarah Jenkins',
        athleteImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150',
        thumbnail: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=600&h=800',
        views: '89K',
        platform: 'instagram',
        date: 'Yesterday',
        tags: ['Lifestyle', 'Travel']
    },
    {
        id: '12',
        type: 'video',
        title: 'Core Workout for Explosiveness',
        athlete: 'FitPro Training',
        athleteImage: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=150&h=150',
        thumbnail: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=600&h=400',
        duration: '12:00',
        views: '300K',
        platform: 'youtube',
        date: '2 weeks ago',
        tags: ['Training', 'Fitness']
    },
    {
        id: '13',
        type: 'article',
        title: 'Transfer Window: Top 10 Rumors',
        athlete: 'Global Football News',
        athleteImage: 'https://images.unsplash.com/photo-1579952363873-27f3bde9f55?auto=format&fit=crop&q=80&w=150&h=150',
        thumbnail: 'https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&q=80&w=600&h=400',
        views: '2M Reads',
        platform: 'web',
        date: '4 hours ago',
        tags: ['News', 'Transfer Market']
    },
    {
        id: '14',
        type: 'social',
        title: 'Thank you for the support! 🙏',
        athlete: 'David Okafor',
        athleteImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150',
        thumbnail: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=600&h=600',
        views: '45K',
        platform: 'twitter',
        date: 'Just now',
        tags: ['Community', 'Personal']
    },
    {
        id: '15',
        type: 'podcast',
        title: 'The Future of Sports Tech',
        athlete: 'TechCrunch',
        athleteImage: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=150&h=150',
        thumbnail: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=600&h=400',
        duration: '32:00',
        views: '8K',
        platform: 'spotify',
        date: '5 days ago',
        tags: ['Business', 'Technology']
    },
    {
        id: '16',
        type: 'video',
        title: 'Penalty Shootout Challenge vs Fan',
        athlete: 'Marcus Chen',
        athleteImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150',
        thumbnail: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&q=80&w=600&h=400',
        duration: '08:15',
        views: '1.5M',
        platform: 'youtube',
        date: '1 day ago',
        tags: ['Entertainment', 'Fan Interaction']
    }
];
