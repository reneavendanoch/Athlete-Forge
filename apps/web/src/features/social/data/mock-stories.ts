export type StoryType = 'image' | 'video';

export interface Story {
    id: string;
    url: string;
    type: StoryType;
    duration: number; // in seconds
    timestamp: string; // ISO string
    isViewed?: boolean;
}

export interface StoryGroup {
    userId: string;
    username: string;
    userAvatar: string;
    stories: Story[];
    allViewed?: boolean;
}

export const MOCK_STORIES: StoryGroup[] = [
    {
        userId: 'u1',
        username: 'kai_volleyball',
        userAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop',
        stories: [
            {
                id: 's1',
                url: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?q=80&w=1000&auto=format&fit=crop',
                type: 'image',
                duration: 5,
                timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 mins ago
            },
            {
                id: 's2',
                url: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=1000&auto=format&fit=crop',
                type: 'image',
                duration: 5,
                timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(), // 5 mins ago
            }
        ]
    },
    {
        userId: 'u2',
        username: 'thunder_fc',
        userAvatar: 'https://images.unsplash.com/photo-1563299796-b729d0af54a5?w=100&h=100&fit=crop',
        stories: [
            {
                id: 's3',
                url: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=1000&auto=format&fit=crop',
                type: 'image',
                duration: 5,
                timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(), // 1 hour ago
            }
        ]
    },
    {
        userId: 'u3',
        username: 'sarah_swim',
        userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
        stories: [
            {
                id: 's4',
                url: 'https://images.unsplash.com/photo-1519315901367-f34f915875db?q=80&w=1000&auto=format&fit=crop',
                type: 'image',
                duration: 5,
                timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(), // 2 hours ago
            }
        ]
    },
    {
        userId: 'u4',
        username: 'atlas_academy',
        userAvatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop',
        stories: [
            {
                id: 's5',
                url: 'https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?q=80&w=1000&auto=format&fit=crop',
                type: 'image',
                duration: 5,
                timestamp: new Date(Date.now() - 1000 * 60 * 180).toISOString(), // 3 hours ago
            },
            {
                id: 's6',
                url: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=1000&auto=format&fit=crop',
                type: 'image',
                duration: 5,
                timestamp: new Date(Date.now() - 1000 * 60 * 10).toISOString(), // 10 mins ago
            }
        ]
    },
    {
        userId: 'u5',
        username: 'max_speed',
        userAvatar: 'https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?w=100&h=100&fit=crop',
        stories: [
            {
                id: 's7',
                url: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=1000&auto=format&fit=crop',
                type: 'image',
                duration: 5,
                timestamp: new Date(Date.now() - 1000 * 60 * 240).toISOString(), // 4 hours ago
            }
        ]
    }
];
