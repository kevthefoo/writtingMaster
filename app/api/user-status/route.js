import { auth } from "@clerk/nextjs/server";
import { supabaseAdmin } from "@/lib/supabase";
import { NextResponse } from "next/server";

export async function GET(req) {
    try {
        const { userId } = await auth();

        if (!userId) {
            return NextResponse.json(
                { error: "Unauthorized" },
                { status: 401 }
            );
        }

        const { data: userData, error } = await supabaseAdmin
            .from("users")
            .select("*")
            .eq("clerk_id", userId)
            .single();

        if (error && error.code !== "PGRST116") {
            throw error;
        }

        // Return default state if user doesn't exist yet
        if (!userData) {
            return NextResponse.json({
                isSubscribed: false,
                freeTrialUsed: false,
                canUseFree: true,
            });
        }

        return NextResponse.json({
            isSubscribed: userData.is_subscribed,
            freeTrialUsed: userData.free_trial_used,
            canUseFree: !userData.free_trial_used,
        });
    } catch (error) {
        console.error("Error fetching user status:", error);
        return NextResponse.json(
            { error: "Failed to fetch user status" },
            { status: 500 }
        );
    }
}
