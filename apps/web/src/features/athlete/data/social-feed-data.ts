import { Instagram, Twitter, Youtube, Activity, Music } from "lucide-react";

export type SocialPost = {
    id: string;
    platform: 'instagram' | 'twitter' | 'youtube' | 'whoop' | 'spotify';
    author: {
        name: string;
        handle: string;
        avatar: string;
    };
    content: {
        text?: string;
        image?: string;
        videoThumbnail?: string;
        title?: string; // YouTube
        stats?: { label: string; value: string }[]; // Whoop
        track?: { title: string; artist: string; cover: string }; // Spotify
    };
    metrics: {
        likes: number;
        comments: number;
        shares?: number;
        views?: number;
    };
    timestamp: string;
    url: string;
};

export const SOCIAL_POSTS: SocialPost[] = [
    {
        id: '1',
        platform: 'instagram',
        author: {
            name: 'Sarah Jenkins',
            handle: '@sarah.jenkins',
            avatar: 'https://ui.shadcn.com/avatars/04.png'
        },
        content: {
            text: 'Game day preparation! 🏐 Focused and ready for the finals this weekend. huge thanks to everyone for the support!',
            image: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?q=80&w=1000&auto=format&fit=crop'
        },
        metrics: { likes: 12450, comments: 342, shares: 89 },
        timestamp: '2h ago',
        url: '#'
    },
    {
        id: '2',
        platform: 'twitter',
        author: {
            name: 'Sarah Jenkins',
            handle: '@sarahvolleyball',
            avatar: 'https://ui.shadcn.com/avatars/04.png'
        },
        content: {
            text: 'Just finished an intense recovery session. Sleep score is key tonight! 😴 #AthleteLife #Recovery'
        },
        metrics: { likes: 890, comments: 45, shares: 120 },
        timestamp: '4h ago',
        url: '#'
    },
    {
        id: '3',
        platform: 'youtube',
        author: {
            name: 'Sarah Jenkins',
            handle: 'Sarah Jenkins Vlogs',
            avatar: 'https://ui.shadcn.com/avatars/04.png'
        },
        content: {
            title: 'A Day in the Life: Olympic Training Routine',
            videoThumbnail: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1000&auto=format&fit=crop'
        },
        metrics: { likes: 4500, comments: 230, views: 25000 },
        timestamp: '1d ago',
        url: '#'
    },
    {
        id: '4',
        platform: 'whoop',
        author: {
            name: 'Sarah Jenkins',
            handle: 'Whoop Stats',
            avatar: 'https://ui.shadcn.com/avatars/04.png'
        },
        content: {
            stats: [
                { label: 'Strain', value: '18.4' },
                { label: 'Recovery', value: '92%' },
                { label: 'Sleep', value: '8h 12m' }
            ]
        },
        metrics: { likes: 0, comments: 0 }, // Whoop usually just shared, not liked in same way
        timestamp: '5h ago',
        url: '#'
    },
    {
        id: '5',
        platform: 'spotify',
        author: {
            name: 'Sarah Jenkins',
            handle: 'Listening on Spotify',
            avatar: 'https://ui.shadcn.com/avatars/04.png'
        },
        content: {
            track: {
                title: 'Can\'t Stop',
                artist: 'Red Hot Chili Peppers',
                cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1000&auto=format&fit=crop'
            }
        },
        metrics: { likes: 56, comments: 2 },
        timestamp: 'Now',
        url: '#'
    },
    {
        id: '6',
        platform: 'instagram',
        author: {
            name: 'Sarah Jenkins',
            handle: '@sarah.jenkins',
            avatar: 'https://ui.shadcn.com/avatars/04.png'
        },
        content: {
            text: 'Throwback to the gold medal match! 🥇 What a moment.',
            image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=1000&auto=format&fit=crop'
        },
        metrics: { likes: 25000, comments: 890, shares: 450 },
        timestamp: '3d ago',
        url: '#'
    }
];
