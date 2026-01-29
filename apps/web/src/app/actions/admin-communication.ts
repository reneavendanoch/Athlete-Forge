"use server";

export interface CommunicationTemplate {
    id: string;
    label: string;
    subject: string;
    body: string;
}

export async function getCommunicationTemplates(): Promise<CommunicationTemplate[]> {
    return [
        {
            id: 'payout_issue',
            label: 'Payout Method Issue',
            subject: 'Action Required: Update Payout Information',
            body: 'Hi {{name}},\n\nWe attempted to process your payout but failed because no valid payout method is connected. Please update your banking or PayPal details in your settings immediately.\n\nBest,\nAdmin Team'
        },
        {
            id: 'payout_sent',
            label: 'Manual Payout Sent',
            subject: 'Payment Notification',
            body: 'Hi {{name}},\n\nWe have manually processed your payout via {{method}}. You should receive the funds shortly.\n\nReference: {{ref}}\n\nBest,\nAdmin Team'
        },
        {
            id: 'account_alert',
            label: 'Account Alert',
            subject: 'Important Account Notice',
            body: 'Hi {{name}},\n\nWe noticed unusual activity on your account. Please contact support or verify your recent transactions.\n\nBest,\nSecurity Team'
        },
        {
            id: 'general',
            label: 'General Message',
            subject: '',
            body: 'Hi {{name}},\n\n[Write your message here]\n\nBest,\nAdmin Team'
        }
    ];
}

export async function sendAdminMessage(recipientId: string, subject: string, body: string, type: 'email' | 'notification' = 'email') {
    // Mock Implementation
    console.log(`[Admin Communication] Sending ${type} to ${recipientId}`);
    console.log(`Subject: ${subject}`);
    console.log(`Body: ${body}`);

    await new Promise(resolve => setTimeout(resolve, 800)); // Simulate network delay

    return { success: true };
}
