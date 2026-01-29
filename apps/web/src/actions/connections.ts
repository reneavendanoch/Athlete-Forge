"use server";

import { createClient } from "@/lib/supabase/server";

export type ConnectionType = 'recruitment' | 'introduction' | 'trial' | 'partnership';

export interface ConnectionRequest {
    athleteId: string;
    message: string;
    type: ConnectionType;
    subject: string;
}

export async function requestConnection(data: ConnectionRequest) {
    try {
        const supabase = await createClient();

        // In a real app, we would get the current user's ID
        // const { data: { user } } = await supabase.auth.getUser();
        // if (!user) throw new Error("Unauthorized");

        // Mock Success for now
        // TODO: Insert into 'connections' table

        console.log(`[Connection Request] To: ${data.athleteId} | Type: ${data.type} | Subject: ${data.subject}`);

        // Simulate delay
        await new Promise(resolve => setTimeout(resolve, 800));

        return { success: true, message: "Connection request sent successfully!" };

    } catch (error) {
        console.error("Connection Request Error:", error);
        return { success: false, message: "Failed to send request. Please try again." };
    }
}
