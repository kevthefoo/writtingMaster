import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Navigation from "@/components/Navigation";
import WritingAnalyzer from "@/components/WritingAnalyzer";

async function getUserStatus(userId) {
    try {
        const response = await fetch(
            `${
                process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
            }/api/user-status`,
            {
                headers: {
                    Cookie: `__session=${userId}`,
                },
                cache: "no-store",
            }
        );

        if (response.ok) {
            return await response.json();
        }
        return { isSubscribed: false, freeTrialUsed: false, canUseFree: true };
    } catch (error) {
        console.error("Error fetching user status:", error);
        return { isSubscribed: false, freeTrialUsed: false, canUseFree: true };
    }
}

export default async function DashboardPage() {
    const { userId } = await auth();

    if (!userId) {
        redirect("/");
    }

    const userStatus = await getUserStatus(userId);

    return (
        <div className="min-h-screen bg-gray-50">
            <Navigation isSubscribed={userStatus.isSubscribed} />
            <WritingAnalyzer userStatus={userStatus} />
        </div>
    );
}
