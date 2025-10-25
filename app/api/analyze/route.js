import { auth } from "@clerk/nextjs/server";
import { supabaseAdmin } from "@/lib/supabase";
import { analyzeWriting } from "@/lib/openai";
import { NextResponse } from "next/server";

export async function POST(req) {
    try {
        const { userId } = await auth();

        if (!userId) {
            return NextResponse.json(
                { error: "Unauthorized" },
                { status: 401 }
            );
        }

        const { text, essayType } = await req.json();

        if (!text || text.trim().length < 50) {
            return NextResponse.json(
                { error: "Essay must be at least 50 characters long" },
                { status: 400 }
            );
        }

        // Check user's subscription status and usage
        const { data: userData, error: userError } = await supabaseAdmin
            .from("users")
            .select("*")
            .eq("clerk_id", userId)
            .single();

        if (userError && userError.code !== "PGRST116") {
            throw userError;
        }

        // Create user if doesn't exist
        if (!userData) {
            const { data: newUser, error: createError } = await supabaseAdmin
                .from("users")
                .insert([
                    {
                        clerk_id: userId,
                        is_subscribed: false,
                        free_trial_used: false,
                    },
                ])
                .select()
                .single();

            if (createError) throw createError;
        }

        // Check if user can analyze
        const canAnalyze =
            userData?.is_subscribed || !userData?.free_trial_used;

        if (!canAnalyze) {
            return NextResponse.json(
                {
                    error: "You have used your free trial. Please subscribe to continue.",
                    needsSubscription: true,
                },
                { status: 403 }
            );
        }

        // Analyze the writing
        const analysis = await analyzeWriting(text, essayType);

        // Save the analysis
        const { data: submissionData, error: submissionError } =
            await supabaseAdmin
                .from("submissions")
                .insert([
                    {
                        user_id: userId,
                        essay_text: text,
                        essay_type: essayType,
                        overall_band: analysis.overallBand,
                        task_achievement: analysis.taskAchievement,
                        coherence_cohesion: analysis.coherenceCohesion,
                        lexical_resource: analysis.lexicalResource,
                        grammatical_accuracy: analysis.grammaticalAccuracy,
                        feedback: analysis.feedback,
                        strengths: analysis.strengths,
                        weaknesses: analysis.weaknesses,
                        suggestions: analysis.suggestions,
                    },
                ])
                .select()
                .single();

        if (submissionError) throw submissionError;

        // Mark free trial as used if applicable
        if (!userData?.is_subscribed && !userData?.free_trial_used) {
            await supabaseAdmin
                .from("users")
                .update({ free_trial_used: true })
                .eq("clerk_id", userId);
        }

        return NextResponse.json({
            success: true,
            analysis,
            submissionId: submissionData.id,
        });
    } catch (error) {
        console.error("Error in analyze API:", error);
        return NextResponse.json(
            { error: "Failed to analyze writing. Please try again." },
            { status: 500 }
        );
    }
}
