export type SocialPlatform = 'youtube' | 'instagram' | 'tiktok' | 'twitter' | 'spotify' | 'apple_podcasts';
export type PostType = 'video' | 'image' | 'text' | 'audio';

export interface SocialPost {
    id: string;
    platform: SocialPlatform;
    type: PostType;
    contentUrl: string; // Image URL or Video Thumbnail or Album Art
    caption: string;
    likes: number;
    shares: number;
    timestamp: string;
    authorId: string;
    // New fields for audio
    trackName?: string;
    artistName?: string;
    duration?: string;
}

export interface CreatorProfile {
    id: string;
    username: string;
    displayName: string;
    avatarUrl: string;
    bio: string;
    sport: string;
    followers: string;
    subscriptionTier: string; // e.g. "$15/mo"
    metrics: {
        avgReach: string;
        engagementRate: string;
        demographics: string;
    };
    socialLinks: {
        youtube?: string;
        instagram?: string;
        tiktok?: string;
        twitter?: string;
        spotify?: string;
        twitch?: string;
    };
    posts: SocialPost[];
}

export const MOCK_CREATORS: CreatorProfile[] = [
    {
        id: 'c1',
        username: 'kai_volley',
        displayName: 'Kai Tanaka',
        avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop',
        sport: 'Volleyball',
        bio: 'Pro Volleyball Player | Tokyo 2020 Olympian | Training Tips & Lifestyle',
        followers: '1.2M',
        subscriptionTier: '$9.99/mo',
        metrics: {
            avgReach: '450K',
            engagementRate: '8.5%',
            demographics: '18-24, Asia/US'
        },
        socialLinks: {
            instagram: 'https://instagram.com',
            tiktok: 'https://tiktok.com'
        },
        posts: [
            {
                id: 'p1',
                platform: 'tiktok',
                type: 'video',
                contentUrl: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?q=80&w=800&auto=format&fit=crop',
                caption: 'My vertical jump routine 🚀 #volleyball #training',
                likes: 45000,
                shares: 1200,
                timestamp: '2h ago',
                authorId: 'c1'
            },
            {
                id: 'p2',
                platform: 'instagram',
                type: 'image',
                contentUrl: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=800&auto=format&fit=crop',
                caption: 'Game day focus. Let’s go! 🏐',
                likes: 12500,
                shares: 300,
                timestamp: '1d ago',
                authorId: 'c1'
            }
        ]
    },
    {
        id: 'c2',
        username: 'sarah_swim',
        displayName: 'Sarah Connor',
        avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
        sport: 'Swimming',
        bio: 'Freestyle Specialist | World Record Holder | Ocean Activist',
        followers: '850K',
        subscriptionTier: '$14.99/mo',
        metrics: {
            avgReach: '200K',
            engagementRate: '12%',
            demographics: '25-34, Europe'
        },
        socialLinks: {
            youtube: 'https://youtube.com',
            twitter: 'https://twitter.com'
        },
        posts: [
            {
                id: 'p3',
                platform: 'youtube',
                type: 'video',
                contentUrl: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?q=80&w=1000&auto=format&fit=crop',
                caption: 'FULL DAY OF EATING as a Pro Swimmer 🏊‍♀️ (5000+ Calories)',
                likes: 89000,
                shares: 5000,
                timestamp: '3d ago',
                authorId: 'c2'
            },
            {
                id: 'p4',
                platform: 'twitter',
                type: 'text',
                contentUrl: '',
                caption: 'Thinking about starting a podcast. Who should I invite first? 🤔',
                likes: 1200,
                shares: 450,
                timestamp: '5h ago',
                authorId: 'c2'
            }
        ]
    },
    {
        id: 'c3',
        username: 'marcus_f1',
        displayName: 'Marcus Aurelio',
        avatarUrl: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop',
        sport: 'Motorsport',
        bio: 'F2 Driver | Sim Racing Enthusiast | Tech Nerd',
        followers: '2.5M',
        subscriptionTier: '$24.99/mo',
        metrics: {
            avgReach: '900K',
            engagementRate: '6.2%',
            demographics: '18-45, Global'
        },
        socialLinks: {
            instagram: 'https://instagram.com',
            youtube: 'https://youtube.com',
            twitter: 'https://twitter.com'
        },
        posts: [
            {
                id: 'p5',
                platform: 'instagram',
                type: 'image',
                contentUrl: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=1000&auto=format&fit=crop',
                caption: 'New livery for the weekend! What do you think? 🏎️💨',
                likes: 156000,
                shares: 8000,
                timestamp: '12h ago',
                authorId: 'c3'
            }
        ]
    },
    {
        id: 'c4',
        username: 'elena_gym',
        displayName: 'Elena K.',
        avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
        sport: 'Gymnastics',
        bio: 'Rhythmic Gymnastics | Flexibility Coach | Dancer',
        followers: '3.1M',
        subscriptionTier: '$12.00/mo',
        metrics: {
            avgReach: '1.5M',
            engagementRate: '15%',
            demographics: '13-24, Eastern Europe'
        },
        socialLinks: {
            tiktok: 'https://tiktok.com',
            instagram: 'https://instagram.com'
        },
        posts: [
            {
                id: 'p6',
                platform: 'tiktok',
                type: 'video',
                contentUrl: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800&auto=format&fit=crop',
                caption: 'Can you do this split? 🤸‍♀️ Challenge time!',
                likes: 340000,
                shares: 12000,
                timestamp: '4h ago',
                authorId: 'c4'
            }
        ]
    },
    {
        id: 'c5',
        username: 'dj_nitro',
        displayName: 'DJ Nitro',
        avatarUrl: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&h=100&fit=crop',
        sport: 'Music / Lifestyle',
        bio: 'Official Stadium DJ 🎧 | Hype Tracks & matchday vibes.',
        followers: '500K',
        subscriptionTier: '$4.99/mo',
        metrics: {
            avgReach: '200K',
            engagementRate: '4.5%',
            demographics: '18-24, Global'
        },
        socialLinks: {
            instagram: 'https://instagram.com'
        },
        posts: [
            {
                id: 'p7',
                platform: 'spotify',
                type: 'audio',
                contentUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1000&auto=format&fit=crop',
                caption: 'Game Day Hype Mix 2025 🎵',
                trackName: 'Stadium Anthem Vol. 1',
                artistName: 'DJ Nitro',
                duration: '3:45',
                likes: 8500,
                shares: 1200,
                timestamp: '1d ago',
                authorId: 'c5'
            }
        ]
    },
    {
        id: 'c6',
        username: 'locker_room_pod',
        displayName: 'The Locker Room',
        avatarUrl: 'https://images.unsplash.com/photo-1478737270239-2f02b77ac6d5?w=100&h=100&fit=crop',
        sport: 'Podcast',
        bio: 'Uncensored athlete stories. New episodes every Tuesday.',
        followers: '150K',
        subscriptionTier: '$2.99/mo',
        metrics: {
            avgReach: '80K',
            engagementRate: '15%',
            demographics: '25-45, US/UK'
        },
        socialLinks: {
            twitter: 'https://twitter.com'
        },
        posts: [
            {
                id: 'p8',
                platform: 'apple_podcasts',
                type: 'audio',
                contentUrl: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?q=80&w=1000&auto=format&fit=crop',
                caption: 'Ep. 42: Training Secrets revealed! 🎙️',
                trackName: 'The Locker Room: Ep 42',
                artistName: 'The Locker Room',
                duration: '45:00',
                likes: 3200,
                shares: 500,
                timestamp: '5h ago',
                authorId: 'c6'
            }
        ]
    }
];

// Removed random sort to fix hydration error
export const MOCK_FEED_POSTS: SocialPost[] = MOCK_CREATORS.flatMap(c => c.posts);
