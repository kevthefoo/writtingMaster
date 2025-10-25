import { auth } from "@clerk/nextjs/server";
import { stripe } from "@/lib/stripe";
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

        const { priceId } = await req.json();

        const session = await stripe.checkout.sessions.create({
            customer_email: undefined,
            client_reference_id: userId,
            payment_method_types: ["card"],
            mode: "subscription",
            line_items: [
                {
                    price: priceId,
                    quantity: 1,
                },
            ],
            success_url: `${
                process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
            }/dashboard?success=true`,
            cancel_url: `${
                process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
            }/pricing?canceled=true`,
            metadata: {
                userId,
            },
        });

        return NextResponse.json({ sessionId: session.id, url: session.url });
    } catch (error) {
        console.error("Error creating checkout session:", error);
        return NextResponse.json(
            { error: "Failed to create checkout session" },
            { status: 500 }
        );
    }
}
