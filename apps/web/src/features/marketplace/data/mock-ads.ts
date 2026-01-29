export interface AdCampaign {
    id: string;
    type: "native" | "banner" | "sponsored_post";
    brandName: string;
    brandLogo: string;
    title: string;
    description: string;
    image: string;
    ctaText: string;
    ctaLink: string;
    tags?: string[];
}

export const MOCK_ADS: AdCampaign[] = [
    {
        id: "ad_1",
        type: "native",
        brandName: "Nike Pro",
        brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Logo_NIKE.svg/1200px-Logo_NIKE.svg.png",
        title: "Unleash Your Speed",
        description: "The new Mercurial Superfly is here. Engineered for the fastest players on the pitch.",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070&auto=format&fit=crop",
        ctaText: "Shop Now",
        ctaLink: "/shop/nike",
        tags: ["Gear", "Football"]
    },
    {
        id: "ad_2",
        type: "native",
        brandName: "Red Bull",
        brandLogo: "https://upload.wikimedia.org/wikipedia/en/thumb/f/f5/Red_Bull_GmbH_logo.svg/1200px-Red_Bull_GmbH_logo.svg.png",
        title: "Fuel Your Ambition",
        description: "Get the energy you need to train harder and go further. Visit the Red Bull Athlete Zone.",
        image: "https://images.unsplash.com/photo-1626245347206-8dce28266205?q=80&w=2070&auto=format&fit=crop",
        ctaText: "Lear More",
        ctaLink: "/energy",
        tags: ["Nutrition", "Performance"]
    },
    {
        id: "ad_3",
        type: "sponsored_post",
        brandName: "Under Armour",
        brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Under_armour_logo.svg/1200px-Under_armour_logo.svg.png",
        title: "Project Rock Collection",
        description: "Built for the hardest workers in the room. New drop available now.",
        image: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=1956&auto=format&fit=crop",
        ctaText: "View Collection",
        ctaLink: "/shop/ua",
        tags: ["Training", "Apparel"]
    },
    {
        id: "ad_4",
        type: "native",
        brandName: "Whoop",
        brandLogo: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Whoop_Inc._Logo.jpg",
        title: "Unlock Your Potential",
        description: "Track your sleep, strain, and recovery with the world's most advanced fitness wearable.",
        image: "https://images.unsplash.com/photo-1576243345690-8e4b78e69eee?q=80&w=2070&auto=format&fit=crop",
        ctaText: "Get Free Strap",
        ctaLink: "/tech/whoop",
        tags: ["Tech", "Wearable"]
    }
];
