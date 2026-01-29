
import { Instagram, Twitter, Linkedin, Youtube, Twitch, Facebook, Ghost, MessageCircle, Pin, Plus, X, ShoppingBag, Play, MessageSquare, Phone } from "lucide-react";

export interface Story {
    id: string;
    platform: 'instagram' | 'tiktok' | 'twitter' | 'x' | 'youtube' | 'snapchat' | 'twitch' | 'discord' | 'whatsapp' | 'default';
    url: string; // Image or Video URL
    type: 'image' | 'video';
    duration: number; // seconds
    timestamp: string; // e.g. "2h ago"
    user: {
        name: string;
        avatar: string;
        handle: string;
    };
}

export const ICON_MAP: Record<string, any> = {
    "instagram": Instagram,
    "twitter": Twitter,
    "x": X,
    "linkedin": Linkedin,
    "youtube": Youtube,
    "twitch": Twitch,
    "snapchat": Ghost,
    "reddit": MessageCircle,
    "pinterest": Pin,
    "facebook": Facebook,
    "tiktok": ShoppingBag,
    "discord": MessageSquare,
    "whatsapp": Phone
};

export const BRAND_COLORS: Record<string, string> = {
    "instagram": "from-purple-500 via-pink-500 to-orange-500",
    "tiktok": "from-[#00f2ea] to-[#ff0050]",
    "snapchat": "from-yellow-400 to-yellow-300",
    "youtube": "from-red-600 to-red-500",
    "twitter": "from-blue-400 to-blue-500",
    "x": "from-gray-900 to-gray-700",
    "twitch": "from-purple-600 to-purple-400",
    "discord": "from-indigo-500 to-indigo-400",
    "whatsapp": "from-green-500 to-green-400",
    "default": "from-gray-400 to-gray-500"
};

// Mock Stories Data
export const MOCK_STORIES: Story[] = [
    {
        id: '1', platform: 'instagram', type: 'image', duration: 5, timestamp: '2h ago',
        url: 'https://images.unsplash.com/photo-1611095973763-414019e72400?auto=format&fit=crop&q=80&w=600&h=1000',
        user: { name: 'Sarah Jenkins', avatar: '/sarah-avatar.png', handle: '@sarah.volleyball' }
    },
    {
        id: '2', platform: 'tiktok', type: 'image', duration: 5, timestamp: '1h ago',
        url: 'https://images.unsplash.com/photo-1593786481097-cf281dd12e9e?auto=format&fit=crop&q=80&w=600&h=1000',
        user: { name: 'Sarah Jenkins', avatar: '/sarah-avatar.png', handle: '@sarahj_volleyball' }
    },
    {
        id: '3', platform: 'x', type: 'image', duration: 5, timestamp: '30m ago',
        url: 'https://images.unsplash.com/photo-1611605698335-8b1569810432?auto=format&fit=crop&q=80&w=600&h=1000',
        user: { name: 'Sarah Jenkins', avatar: '/sarah-avatar.png', handle: '@sarah_j_vb' }
    },
    {
        id: '4', platform: 'snapchat', type: 'image', duration: 5, timestamp: '10m ago',
        url: 'https://images.unsplash.com/photo-1579998625906-8c9df4d27195?auto=format&fit=crop&q=80&w=600&h=1000',
        user: { name: 'Sarah Jenkins', avatar: '/sarah-avatar.png', handle: '@sarah.snap' }
    },
    {
        id: '5', platform: 'whatsapp', type: 'image', duration: 5, timestamp: '5m ago',
        url: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?auto=format&fit=crop&q=80&w=600&h=1000',
        user: { name: 'Sarah Jenkins', avatar: '/sarah-avatar.png', handle: '+1 555...' }
    },
    {
        id: '6', platform: 'twitch', type: 'image', duration: 5, timestamp: 'Live now',
        url: 'https://images.unsplash.com/photo-1547043812-706f9778216c?auto=format&fit=crop&q=80&w=600&h=1000',
        user: { name: 'Sarah Jenkins', avatar: '/sarah-avatar.png', handle: 'sarah_gaming' }
    },
    {
        id: '7', platform: 'youtube', type: 'image', duration: 5, timestamp: '1d ago',
        url: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=600&h=1000',
        user: { name: 'Sarah Jenkins', avatar: '/sarah-avatar.png', handle: 'Sarah Vlogs' }
    },
    {
        id: '8', platform: 'discord', type: 'image', duration: 5, timestamp: 'Now',
        url: 'https://images.unsplash.com/photo-1614680376408-81e91ffe3db7?auto=format&fit=crop&q=80&w=600&h=1000',
        user: { name: 'Sarah Jenkins', avatar: '/sarah-avatar.png', handle: 'Sarah#1234' }
    }
];
