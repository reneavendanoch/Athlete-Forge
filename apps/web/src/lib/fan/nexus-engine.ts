import { Trophy, Activity, ShoppingBag, Radio, Info, ArrowRight, TrendingUp } from "lucide-react";

export type ContentType = 'highlight' | 'merch' | 'match' | 'news' | 'social' | 'poll' | 'transfer' | 'mvp' | 'stat';

export interface NexusItem {
    id: string;
    type: ContentType;
    title: string;
    subtitle?: string;
    image?: string;
    video?: string;
    sport: string; // 'soccer', 'f1', 'mma', 'swimming' etc.
    size: 'small' | 'medium' | 'large' | 'tall' | 'wide';
    meta?: any;
}

export type SubscriptionTier = 'rookie' | 'pro' | 'elite' | 'none';

export interface Message {
    id: string;
    sender: 'user' | 'idol' | 'mod' | 'fan';
    text: string;
    timestamp: string;
    type: 'text' | 'voice' | 'image' | 'system';
    meta?: {
        duration?: string; // for voice
        tier?: SubscriptionTier;
    };
}

export interface ChatChannel {
    id: string;
    name: string;
    type: 'broadcast' | 'group' | 'dm';
    tier: SubscriptionTier;
    messages: Message[];
    onlineCount?: number;
    locked?: boolean;
}

export interface IdolContext {
    idolId: string;
    name: string;
    tier: SubscriptionTier; // The user's current tier with this idol
    channels: ChatChannel[];
}

export interface StoreProduct {
    id: string;
    title: string;
    category: 'merch' | 'digital' | 'ticket' | 'experience';
    price: number;
    image: string;
    tier?: SubscriptionTier; // If set, only available to this tier or higher
    discountPrice?: number; // Price for subscribers
    dropTime?: string; // ISO date for future release
    limitedStock?: number;
    athleteId?: string;
    purchaseUrl: string; // [NEW] External link to purchase
}

// Expanded Image DB
const MOCK_IMAGES = {
    soccer: [
        "https://images.unsplash.com/photo-1579952363873-27f3bde9be2e?q=80&w=1000",
        "https://images.unsplash.com/photo-1543326727-2516faee04e8?q=80&w=1000"
    ],
    basketball: [
        "https://images.unsplash.com/photo-1546519638-68e109498ee2?q=80&w=1000",
        "https://images.unsplash.com/photo-1519861531473-920026393112?q=80&w=1000"
    ],
    f1: [
        "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=1000" // racing car
    ],
    mma: [
        "https://images.unsplash.com/photo-1555596873-aa9d9016e133?q=80&w=1000" // boxing gloves/ring
    ],
    swimming: [
        "https://images.unsplash.com/photo-1530549387789-4c1017266635?q=80&w=1000"
    ],
    transfer: [
        "https://images.unsplash.com/photo-1522778119026-d647f0565c6a?q=80&w=1000" // jersey
    ]
};

export class NexusEngine {

    static getPersonalizedFeed(sport: string = 'all', category: string = 'all'): NexusItem[] {

        const allItems: NexusItem[] = [

            // --- TRANSFERS (New) ---
            {
                id: 'trans-1',
                type: 'transfer',
                sport: 'soccer',
                size: 'wide',
                title: "Official: Mbappé to Madrid",
                subtitle: "Breaking Transfer News",
                image: "https://i.eurosport.com/2023/06/13/3725807-75806068-2560-1440.jpg",
                meta: { from: 'PSG', to: 'Real Madrid', fee: 'Free Transfer', wage: '€50M/yr' }
            },
            {
                id: 'trans-2',
                type: 'transfer',
                sport: 'f1',
                size: 'medium',
                title: "Hamilton to Ferrari",
                subtitle: "The Move of the Century",
                image: MOCK_IMAGES.f1[0],
                meta: { from: 'Mercedes', to: 'Ferrari', fee: 'Contract Expiry' }
            },

            // --- MVP SPOTLIGHTS (New) ---
            {
                id: 'mvp-1',
                type: 'mvp',
                sport: 'basketball',
                size: 'tall',
                title: "MVP Ladder: Week 12",
                image: MOCK_IMAGES.basketball[1],
                meta: {
                    rank: 1,
                    player: "Nikola Jokic",
                    stats: [
                        { label: "PPG", value: "26.4" },
                        { label: "RPG", value: "12.3" },
                        { label: "APG", value: "9.8" }
                    ]
                }
            },
            {
                id: 'mvp-2',
                type: 'mvp',
                sport: 'mma',
                size: 'small',
                title: "P4P King",
                subtitle: "Islam Makhachev",
                image: MOCK_IMAGES.mma[0],
                meta: { rank: 1, record: "25-1-0" } // Pound for Pound
            },

            // --- STANDARD CONTENT ---
            {
                id: 'hero-1',
                type: 'match',
                sport: 'soccer',
                size: 'large',
                title: "Champions League Final",
                subtitle: "Wembley Stadium",
                image: MOCK_IMAGES.soccer[0],
                meta: { status: 'LIVE', score: '1 - 1', time: 'ET 105:00' }
            },
            {
                id: 'f1-live',
                type: 'match',
                sport: 'f1',
                size: 'wide',
                title: "Monaco Grand Prix",
                subtitle: "Lights Out in 10 mins",
                image: MOCK_IMAGES.f1[0],
                meta: { status: 'WARMUP', weather: 'Rain Expected' }
            },
            {
                id: 'swim-1',
                type: 'highlight',
                sport: 'swimming',
                size: 'medium',
                title: "New World Record! 🏊‍♂️",
                subtitle: "Men's 100m Freestyle",
                image: MOCK_IMAGES.swimming[0],
                meta: { time: "46.80s", athlete: "Pan Zhanle" }
            },
            {
                id: 'merch-4',
                type: 'merch',
                sport: 'mma',
                size: 'small',
                title: "UFC 300 Official Tee",
                subtitle: "Legacy Collection",
                image: MOCK_IMAGES.mma[0],
                meta: { price: "$45.00" }
            },
            {
                id: 'clip-2',
                type: 'highlight',
                sport: 'tennis',
                size: 'medium',
                title: "Match Point Madness",
                image: "https://images.unsplash.com/photo-1499522927233-a3b093f4129b?q=80&w=1000",
                meta: { views: "850K", creator: "@wimbledon" }
            },
            // Legacy items
            {
                id: 'news-2',
                type: 'news',
                sport: 'esports',
                size: 'tall',
                title: "T1 Wins Worlds 2025",
                subtitle: "Faker's Legacy Cemented",
                image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1000",
                meta: { source: "Esports Insider", time: "5m ago" }
            },
        ];

        // Filtering Logic
        return allItems.filter(item => {
            const matchSport = sport === 'all' || item.sport === sport;
            const matchCat = category === 'all' ||
                (category === 'live' && item.meta?.status) ||
                (category === 'merch' && item.type === 'merch') ||
                (category === 'transfers' && item.type === 'transfer') ||
                (category === 'news' && item.type === 'news');
            return matchSport && matchCat;
        });
    }

    static getScoutFeed(sport: string = 'all'): NexusItem[] {
        // Scout-specific data (Contracts, Injuries, Valuations)
        const scoutItems: NexusItem[] = [
            {
                id: 'scout-1',
                type: 'transfer',
                sport: 'soccer',
                size: 'large',
                title: "Prospect Alert: Lamine Yamal",
                subtitle: "Contract Expiring in 12 Months",
                image: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=1000",
                meta: { from: 'Barcelona B', to: 'Undecided', fee: 'Est. €80M', wage: 'Current: €25k/wk' }
            },
            {
                id: 'scout-2',
                type: 'stat',
                sport: 'basketball',
                size: 'tall',
                title: "Under-21 Efficiency Leader",
                subtitle: "Victor Wembanyama",
                image: "https://images.unsplash.com/photo-1519766304800-67f5c7650806?q=80&w=1000",
                meta: {
                    rank: "Top 1%",
                    stats: [
                        { label: "PER", value: "28.5" },
                        { label: "WS/48", value: ".210" },
                        { label: "USG%", value: "32%" }
                    ]
                }
            },
            {
                id: 'scout-3',
                type: 'news',
                sport: 'f1',
                size: 'medium',
                title: "Contract Negotiation Update",
                subtitle: "Carlos Sainz / Audi",
                image: "https://images.unsplash.com/photo-1596707325251-8600a9fa12c9?q=80&w=1000",
                meta: { status: "Advanced Talks", probability: "85%" }
            },
            {
                id: 'scout-4',
                type: 'stat',
                sport: 'swimming',
                size: 'small',
                title: "Recovery Monitor",
                subtitle: "Summer McIntosh",
                image: "https://images.unsplash.com/photo-1530549387789-4c1017266635?q=80&w=1000",
                meta: { status: "Cleared", injury: "Shoulder (Grade 1)", rehabilitation: "100%" }
            },
            {
                id: 'scout-5',
                type: 'transfer',
                sport: 'mma',
                size: 'wide',
                title: "Free Agent Watch",
                subtitle: "Francis Ngannou",
                image: "https://images.unsplash.com/photo-1509563268479-0f004cf3f58b?q=80&w=1000",
                meta: { role: 'Heavyweight', record: '17-3', active_bids: 'PFL, ONE' }
            }
        ];

        if (sport === 'all') return scoutItems;
        return scoutItems.filter(i => i.sport === sport);
    }

    static getTicker(sport: string = 'all') {
        const updates = [
            { sport: 'soccer', text: "🚨 HERE WE GO: Mbappé signs for Madrid" },
            { sport: 'f1', text: "🏎️ BREAKING: Newey leaves Red Bull" },
            { sport: 'mma', text: "🥊 UFC 305 Main Event Announced" },
            { sport: 'basketball', text: "🏀 Curry drops 60pts vs Hawks" },
            { sport: 'esports', text: "🎮 Valve announces Half-Life 3 (Rumor)" },
        ];

        if (sport === 'all') return updates;
        if (sport === 'all') return updates;
        return updates.filter(u => u.sport === sport);
    }

    static getIdolChatContext(idolId: string): IdolContext {
        // Mock State: User has different tiers for different idols

        if (idolId === '1') { // LeBron (Elite Tier)
            return {
                idolId: '1',
                name: "LeBron James",
                tier: 'elite',
                channels: [
                    {
                        id: 'c1',
                        name: "📢 Locker Room",
                        type: 'broadcast',
                        tier: 'rookie',
                        messages: [
                            { id: '1', sender: 'idol', text: "Pre-game check in around 6pm today 👑", timestamp: "2h ago", type: 'text' },
                            { id: '2', sender: 'idol', text: "Listen to this...", timestamp: "Yesterday", type: 'voice', meta: { duration: "0:45" } }
                        ]
                    },
                    {
                        id: 'c2',
                        name: "💬 The Huddle",
                        type: 'group',
                        tier: 'pro',
                        onlineCount: 428,
                        messages: [
                            { id: '3', sender: 'fan', text: "Bron dropping 40 tonight?", timestamp: "5m ago", type: 'text' },
                            { id: '4', sender: 'mod', text: "Lineup confirmed.", timestamp: "2m ago", type: 'text' }
                        ]
                    },
                    {
                        id: 'c3',
                        name: "⚡ Direct Line",
                        type: 'dm',
                        tier: 'elite',
                        messages: [
                            { id: '5', sender: 'user', text: "Congrats on the record, King!", timestamp: "1d ago", type: 'text' },
                            { id: '6', sender: 'idol', text: "Appreciate you fam 🙏🏾", timestamp: "5h ago", type: 'text' }
                        ]
                    }
                ]
            };
        } else if (idolId === '2') { // Serena (Rookie Tier)
            return {
                idolId: '2',
                name: "Serena Williams",
                tier: 'rookie',
                channels: [
                    {
                        id: 's1',
                        name: "📢 Locker Room",
                        type: 'broadcast',
                        tier: 'rookie',
                        messages: [
                            { id: '1', sender: 'idol', text: "Olympia's tennis lessons are going great!", timestamp: "3h ago", type: 'text' }
                        ]
                    },
                    {
                        id: 's2',
                        name: "💬 The Huddle",
                        type: 'group',
                        tier: 'pro',
                        locked: true,
                        messages: []
                    },
                    {
                        id: 's3',
                        name: "⚡ Direct Line",
                        type: 'dm',
                        tier: 'elite',
                        locked: true,
                        messages: []
                    }
                ]
            };
        }

        // Default
        return {
            idolId,
            name: "Unknown Athlete",
            tier: 'none',
            channels: []
        };
    }


    static getStoreItems(sport: string = 'all'): StoreProduct[] {
        const products: StoreProduct[] = [
            // Sarah's Actual Shop Items (Prioritized)
            {
                id: 'prod-1',
                title: "Elite Pro Volleyball Knee Pads",
                category: 'merch',
                price: 45,
                image: "https://images.unsplash.com/photo-1510419266-9b5ce4022a81?q=80&w=1000", // Stock image for knee pads
                purchaseUrl: 'https://www.dickssportinggoods.com/f/volleyball-knee-pads',
                limitedStock: 154
            },
            {
                id: 'prod-2',
                title: "Performance Compression Leggings",
                category: 'merch',
                price: 85,
                discountPrice: 65, // Sale price mapped to discount
                image: "https://images.unsplash.com/photo-1506619216599-9d16d0903dfd?q=80&w=1000", // Leggings
                purchaseUrl: 'https://www.gymshark.com/collections/leggings', // Updated to functional link
                tier: 'pro'
            },
            {
                id: 'prod-3',
                title: "Recovery Whey Protein - Chocolate",
                category: 'merch', // Mapped from Nutrition
                price: 55,
                image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?q=80&w=1000", // Protein shake
                purchaseUrl: 'https://1stphorm.com/collections/protein', // Updated to functional link
                limitedStock: 200
            },
            // DROPS
            {
                id: 'p1',
                title: "LeBron 'King's Court' Jersey - Limited Edition",
                category: 'merch',
                price: 180,
                discountPrice: 140, // Pro/Elite Price
                image: "https://static.nike.com/a/images/t_PDP_1280_v1/f_auto,q_auto:eco/e665476a-54eb-4852-b198-5c5f0d922a94/lebron-james-lakers-icon-edition-2020-swingman-jersey-vL5s08.png",
                tier: 'pro',
                limitedStock: 45,
                athleteId: '1',
                purchaseUrl: 'https://nike.com'
            },
            {
                id: 'p2',
                title: "Signed Match Ball - UCL Final",
                category: 'merch',
                price: 500,
                image: "https://images.unsplash.com/photo-1614632537190-23e4146777db?q=80&w=1000",
                limitedStock: 1,
                dropTime: new Date(Date.now() + 1000 * 60 * 60 * 2).toISOString(), // Drops in 2 hours
                purchaseUrl: 'https://uefa.com/store'
            },
            // Digital
            {
                id: 'p3',
                title: "Neymar 'Rainbow Flick' - Rare Highlight NFT",
                category: 'digital',
                price: 25,
                image: "https://images.unsplash.com/photo-1626245347206-8d1976f777de?q=80&w=1000",
                purchaseUrl: 'https://opensea.io'
            },
            // Tickets
            {
                id: 'p4',
                title: "VIP Paddock Pass - Monaco GP",
                category: 'experience',
                price: 2500,
                discountPrice: 2000,
                image: "https://images.unsplash.com/photo-1533107862482-0e6974b06ec4?q=80&w=1000",
                tier: 'elite',
                purchaseUrl: 'https://f1.com/tickets'
            },
            // Standard
            {
                id: 'p5',
                title: "Team Cap 2026",
                category: 'merch',
                price: 35,
                image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=1000",
                purchaseUrl: 'https://shop.redbull.com'
            },

        ];

        return products;
    }
}
