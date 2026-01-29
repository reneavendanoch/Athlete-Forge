export interface AdminUser {
    id: string;
    name: string;
    email: string;
    role: 'athlete' | 'club' | 'scout' | 'fan';
    status: 'active' | 'suspended' | 'banned' | 'pending';
    joinDate: string;
    lastActive: string;
    reportsReceived: number;
    avatar: string;
}

export interface ReportTicket {
    id: string;
    targetUserId: string;
    reporterId: string;
    reason: string;
    status: 'open' | 'resolved' | 'dismissed';
    severity: 'low' | 'medium' | 'high';
    timestamp: string;
}

export interface AdminTransaction {
    id: string;
    type: 'commission' | 'ad_revenue' | 'subscription' | 'trade_fee';
    amount: number;
    description: string;
    status: 'completed' | 'pending' | 'failed';
    date: string;
}

export const MOCK_ADMIN_USERS: AdminUser[] = [
    {
        id: 'u-1',
        name: 'Sarah Connor',
        email: 'sarah@example.com',
        role: 'athlete',
        status: 'active',
        joinDate: 'Jan 12, 2024',
        lastActive: 'Just now',
        reportsReceived: 0,
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=100'
    },
    {
        id: 'u-2',
        name: 'Thunder FC',
        email: 'admin@thunderfc.com',
        role: 'club',
        status: 'active',
        joinDate: 'Dec 01, 2023',
        lastActive: '2h ago',
        reportsReceived: 1,
        avatar: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=100'
    },
    {
        id: 'u-3',
        name: 'Bad Actor User',
        email: 'troll@example.com',
        role: 'fan',
        status: 'suspended',
        joinDate: 'Mar 15, 2024',
        lastActive: '1d ago',
        reportsReceived: 12,
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100'
    },
    {
        id: 'u-4',
        name: 'Elite Scouts Int.',
        email: 'contact@elitescouts.com',
        role: 'scout',
        status: 'active',
        joinDate: 'Feb 10, 2024',
        lastActive: '5m ago',
        reportsReceived: 0,
        avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=100'
    }
];

export const MOCK_TRANSACTIONS: AdminTransaction[] = [
    { id: 'tx-001', type: 'commission', amount: 4500, description: 'Transfer Fee: Player X to Real Madrid', status: 'completed', date: 'Today' },
    { id: 'tx-002', type: 'ad_revenue', amount: 1200, description: 'Ad Campaign: Nike Mercurial (500k impressions)', status: 'completed', date: 'Yesterday' },
    { id: 'tx-003', type: 'subscription', amount: 299, description: 'New Club Subscription: Atlas Academy', status: 'completed', date: 'Yesterday' },
    { id: 'tx-004', type: 'trade_fee', amount: 150, description: 'Scout Access Pass', status: 'pending', date: '2d ago' },
];
