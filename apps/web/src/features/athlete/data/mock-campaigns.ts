import { HandHeart, Plane, Trophy, Dumbbell } from "lucide-react";

export interface Donor {
    id: string;
    name: string;
    amount: number;
    message?: string;
    date: string; // ISO string
    avatar?: string;
}

export interface Campaign {
    id: string;
    title: string;
    description: string;
    goal: number;
    raised: number;
    deadline: string; // ISO string
    donors: Donor[];
    category: 'travel' | 'equipment' | 'medical' | 'training';
    image?: string;
}

export const MOCK_CAMPAIGNS: Campaign[] = [
    {
        id: "c1",
        title: "Road to Nationals 2025",
        description: "Help cover travel and accommodation costs for the National Championship in Chicago. Every contribution gets me closer to gold!",
        goal: 5000,
        raised: 3250,
        deadline: "2025-06-15T00:00:00Z",
        category: 'travel',
        image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop",
        donors: [
            { id: "d1", name: "Michael R.", amount: 500, message: "Go get 'em Sarah!", date: "2024-12-10T10:00:00Z" },
            { id: "d2", name: "Jessica W.", amount: 100, message: "Proud of you!", date: "2024-12-12T14:30:00Z" },
            { id: "d3", name: "Anonymous", amount: 2000, date: "2024-12-05T09:00:00Z" },
            { id: "d4", name: "Coach Dave", amount: 250, message: "Hard work pays off.", date: "2024-12-15T16:45:00Z" }
        ]
    },
    {
        id: "c2",
        title: "New Pro-Grade Gear",
        description: "Upgrading my training equipment to professional standards including new knee pads and recovery boots.",
        goal: 1500,
        raised: 450,
        deadline: "2025-02-01T00:00:00Z",
        category: 'equipment',
        donors: [
            { id: "d5", name: "Mom & Dad", amount: 200, message: "Happy Birthday early!", date: "2024-11-20T10:00:00Z" },
            { id: "d6", name: "Alex T.", amount: 50, message: "Keep grinding.", date: "2024-12-01T11:20:00Z" }
        ]
    }
];

export const getCategoryIcon = (category: Campaign['category']) => {
    switch (category) {
        case 'travel': return Plane;
        case 'equipment': return Dumbbell;
        case 'medical': return HandHeart;
        case 'training': return Trophy;
        default: return Trophy;
    }
};
