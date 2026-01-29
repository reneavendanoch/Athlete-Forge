
import { MARKETPLACE_ATHLETES } from "@/features/marketplace/data/mock-marketplace-data";

export type StaffRole = 'head_coach' | 'field_coach' | 'physio' | 'analyst';

export interface StaffMember {
    id: string;
    clubId: string; // Linking to Club
    name: string;
    role: StaffRole;
    avatar: string;
    email?: string;
    tempPassword?: string;
    permissions?: {
        canAssignWork: boolean;
        canCommunicate: boolean;
    };
}

export interface AthleteList {
    id: string;
    clubId: string;
    name: string;
    athleteIds: string[];
}

// ... (keep middle types)

export const STAFF_MEMBERS: StaffMember[] = [
    // Thunder FC Staff
    {
        id: 'st-thunder-1',
        clubId: 'c-thunder',
        name: 'Coach Pep',
        role: 'head_coach',
        avatar: 'https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?q=80&w=200',
        permissions: { canAssignWork: true, canCommunicate: true }
    },
    {
        id: 'st-thunder-2',
        clubId: 'c-thunder',
        name: 'Mikel A.',
        role: 'field_coach',
        avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200',
        permissions: { canAssignWork: true, canCommunicate: true }
    },
    {
        id: 'st-thunder-3',
        clubId: 'c-thunder',
        name: 'Dr. Cugat',
        role: 'physio',
        avatar: 'https://images.unsplash.com/photo-1537368910025-bc005fbede68?q=80&w=200',
        permissions: { canAssignWork: false, canCommunicate: true }
    },

    // Atlas Academy Staff
    {
        id: 'st-atlas-1',
        clubId: 'c-atlas',
        name: 'Ruben A.',
        role: 'head_coach',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200',
        permissions: { canAssignWork: true, canCommunicate: true }
    },
    {
        id: 'st-atlas-2',
        clubId: 'c-atlas',
        name: 'Carlos P.',
        role: 'field_coach',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200',
        permissions: { canAssignWork: true, canCommunicate: true }
    },
];

// Mock Club Roster (Subset of Marketplace + Custom)
export const CLUB_ROSTER = {
    'c-thunder': MARKETPLACE_ATHLETES.slice(0, 5).map(a => a.id),
    'c-atlas': MARKETPLACE_ATHLETES.slice(5, 8).map(a => a.id)
};

export const PRESET_LISTS: AthleteList[] = [
    { id: 'l-1', clubId: 'c-thunder', name: 'First Team Starters', athleteIds: ['1', '2', '4'] },
    { id: 'l-2', clubId: 'c-thunder', name: 'Rehab Group', athleteIds: ['3', '5'] },
    { id: 'l-3', clubId: 'c-atlas', name: 'U19 Squad', athleteIds: ['6', '7', '8'] }
];

export const TRAINING_PLANS: TrainingPlan[] = [
    // Thunder FC Plans
    { id: 'tp-1', clubId: 'c-thunder', title: 'Pre-Season Macro Cycle 2025', type: 'macro', assignedTo: 'First Team', week: 1, status: 'published', author: 'Coach Pep' },
    { id: 'tp-2', clubId: 'c-thunder', title: 'High Press & Transition', type: 'daily', assignedTo: 'First Team', week: 24, status: 'published', author: 'Mikel A.' },
    { id: 'tp-3', clubId: 'c-thunder', title: 'ACL Rehab Protocol - Phase 2', type: 'recovery', assignedTo: 'Injured', week: 24, status: 'draft', author: 'Dr. Cugat' },

    // Atlas Academy Plans
    { id: 'tp-4', clubId: 'c-atlas', title: 'Youth Development Cycle U19', type: 'macro', assignedTo: 'U19', week: 12, status: 'published', author: 'Ruben A.' },
    { id: 'tp-5', clubId: 'c-atlas', title: 'Technical Drills: Ball Control', type: 'daily', assignedTo: 'U15', week: 13, status: 'published', author: 'Carlos P.' },
];

export const BIO_LAB_RESULTS: BioMetricResult[] = [
    { id: 'br-1', athleteName: 'Sarah Jenkins', athleteId: 'at-1', date: '2024-12-10', testType: 'VO2 Max', value: '58 ml/kg/min', score: 92, trend: 'up', status: 'optimal' },
    { id: 'br-2', athleteName: 'John Doe', athleteId: 'at-2', date: '2024-12-10', testType: 'Max Exertion', value: '185 bpm', score: 85, trend: 'stable', status: 'optimal' },
    { id: 'br-3', athleteName: 'Mike Ross', athleteId: 'at-3', date: '2024-12-08', testType: 'Lactate Threshold', value: '3.5 mmol/L', score: 65, trend: 'down', status: 'warning' }
];

// --- MEDICAL & PHYSIO DATA ---

export type MedicalStatus = 'cleared' | 'caution' | 'injured' | 'rehab';
export type RehabStage = 'home' | 'clinic' | 'gym' | 'field' | 'match_ready';

export interface SurgeryRecord {
    id: string;
    date: string;
    procedure: string; // "ACL Reconstruction"
    surgeon: string;
    notes: string;
}

export interface MedicalRecord {
    id: string;
    athleteId: string;
    athleteName: string; // De-normalized for convenience
    status: MedicalStatus;

    // Active Injury (if any)
    currentInjury?: {
        diagnosis: string; // "Hamstring Strain Grade 2"
        dateOfInjury: string;
        expectedReturn: string;
        rehabStage: RehabStage; // For Kanban
        painLevel: number; // 1-10
    };

    // Tracking
    mentalHealthScore: number; // 1-100 (100 = Excellent)
    physioScore: number; // 1-100 (Physical Readiness)

    // History
    surgeries: SurgeryRecord[];
}

export const MEDICAL_RECORDS: MedicalRecord[] = [
    {
        id: 'mr-1',
        athleteId: '3', // Elena
        athleteName: 'Elena Popov',
        status: 'injured',
        currentInjury: {
            diagnosis: 'ACL Tear',
            dateOfInjury: '2024-11-15',
            expectedReturn: '2025-06-01',
            rehabStage: 'clinic',
            painLevel: 4
        },
        mentalHealthScore: 72, // Struggling with injury
        physioScore: 45,
        surgeries: [
            { id: 's-1', date: '2024-11-20', procedure: 'ACL Reconstruction (Right)', surgeon: 'Dr. Cugat', notes: 'Successful graft.' }
        ]
    },
    {
        id: 'mr-2',
        athleteId: '5', // Liam
        athleteName: 'Liam O\'Connor',
        status: 'rehab',
        currentInjury: {
            diagnosis: 'Ankle Sprain Grade 2',
            dateOfInjury: '2024-12-01',
            expectedReturn: '2025-01-15',
            rehabStage: 'gym',
            painLevel: 2
        },
        mentalHealthScore: 88,
        physioScore: 70,
        surgeries: []
    },
    {
        id: 'mr-4', // Hiroshi
        athleteId: '4',
        athleteName: 'Hiroshi Tanaka',
        status: 'caution',
        currentInjury: {
            diagnosis: 'Shoulder Fatigue',
            dateOfInjury: '2024-12-10',
            expectedReturn: '2024-12-20',
            rehabStage: 'field',
            painLevel: 1
        },
        mentalHealthScore: 95,
        physioScore: 85,
        surgeries: [
            { id: 's-2', date: '2020-05-10', procedure: 'Tommy John Surgery', surgeon: 'Dr. Andrews', notes: 'Full recovery.' }
        ]
    }
];
