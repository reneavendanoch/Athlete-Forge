export type MilestoneType =
    | 'medal' | 'trophy' | 'certificate' | 'badge' // Original
    | 'match_result'    // Scored 3 goals, Won Final, etc.
    | 'contract'        // Signed with Agent, Nike Deal, Club Contract
    | 'press'           // Featured in Magazine, Interview, Viral Clip
    | 'team_history'    // Joined Club, Transferred, Captaincy
    | 'training_pr'     // Bench Press PR, 100m Time, VO2 Max Record
    | 'education'       // Coaching License, Nutrition Cert, Degree
    | 'injury'          // Surgery, Cleared to Play (Resilience)
    | 'equipment';      // Sponsorship Gear, Custom Boots

export type CompetitionLevel =
    'local' | 'regional' | 'provincial' | 'state' | 'interstate' | 'national' |
    'international' | 'pro_league' | 'olympic' | 'world_record' |
    'community' | 'viral' | 'personal_best' | 'milestone' | 'career_defining';

export interface CareerMilestone {
    id: string;
    type: MilestoneType;
    level: CompetitionLevel;

    // Timeline
    year: number;
    month: string;
    date?: string; // More specific date if needed

    // Content
    title: string;          // "Signed with Manchester United"
    event?: string;         // "Premier League 2024" or "Transfer Window"
    description?: string;   // Rich text description of the event
    location?: string;

    // Metrics
    rank?: number;
    points?: number;        // Global Ranking Points
    stats?: Record<string, string | number>; // { "Goals": 3, "Assists": 1, "Deal Value": "$50k" }

    // Media
    image?: string;
    url?: string;           // Link to article, video, contract
    verified?: boolean;     // Blockchain/Organization verified

    // Context
    organization?: string;  // "Nike", "FIFA", "Local Gym"
    isTopTen?: boolean;
}

export const INITIAL_MILESTONES: CareerMilestone[] = [
    // 2024
    {
        id: "1", type: "medal", level: "state", year: 2024, month: "May",
        title: "State Champion", event: "Texas 6A Finals",
        rank: 1, points: 1000, isTopTen: true, location: "Houston, TX",
        stats: { "Sets Won": "3-0", "Aces": 12 },
        organization: "UIL"
    },
    {
        id: "2", type: "contract", level: "pro_league", year: 2024, month: "Apr",
        title: "Academy Contract Signed", event: "Pro Draft",
        description: "Officially signed 2-year development deal with Austin FC Academy.",
        points: 500, location: "Austin, TX",
        stats: { "Duration": "2 Years", "Scholarship": "Full" },
        organization: "Austin FC"
    },
    {
        id: "3", type: "press", level: "viral", year: 2024, month: "Mar",
        title: "Viral Dunk Clip", event: "Community Pickup",
        description: "Clip picked up by House of Highlights.",
        points: 250, location: "Venice Beach, CA",
        stats: { "Views": "1.2M", "Likes": "450k" },
        url: "https://instagram.com/..."
    },
    {
        id: "4", type: "training_pr", level: "personal_best", year: 2024, month: "Feb",
        title: "Sub 10.5s 100m", event: "Spring Training",
        description: "Broke personal barrier during wind-legal time trial.",
        points: 100, location: "Track Center",
        stats: { "Time": "10.48s", "Wind": "+1.2" }
    },
    {
        id: "5", type: "team_history", level: "career_defining", year: 2024, month: "Jan",
        title: "Named Team Captain", event: "Season Opener",
        description: "Voted by teammates to lead the varsity squad.",
        location: "Dallas, TX",
        organization: "Highland Park HS"
    },
    // Older
    {
        id: "6", type: "medal", level: "national", year: 2023, month: "Nov",
        title: "MVP - Best Spiker", event: "Lone Star Classic",
        rank: 1, points: 500, isTopTen: true, location: "Dallas, TX",
        organization: "USAV"
    },
    {
        id: "7", type: "injury", level: "milestone", year: 2023, month: "Aug",
        title: "ACL Recovery cleared", event: "Medical Clearance",
        description: "Fully cleared for contact after 6 months of rehab. The comeback starts now.",
        location: "Medical Center",
        stats: { "Rehab Time": "6 Months" }
    },
    {
        id: "8", type: "equipment", level: "pro_league", year: 2024, month: "Jan",
        title: "Nike Phantom GX Elite", event: "Sponsorship Drop",
        description: "New season boots received from Nike Football.",
        location: "Austin, TX",
        organization: "Nike"
    }
];

// Helper to keep old imports working temporarily (mapped)
export type Achievement = CareerMilestone;
export type AchievementType = MilestoneType;
export const INITIAL_ACHIEVEMENTS = INITIAL_MILESTONES;
