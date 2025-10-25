import { headers } from "next/headers";
import { stripe } from "@/lib/stripe";
import { supabaseAdmin } from "@/lib/supabase";
import { NextResponse } from "next/server";

export async function POST(req) {
    const body = await req.text();
    const signature = (await headers()).get("stripe-signature");

    let event;

    try {
        event = stripe.webhooks.constructEvent(
            body,
            signature,
            process.env.STRIPE_WEBHOOK_SECRET
        );
    } catch (err) {
        console.error("Webhook signature verification failed:", err.message);
        return NextResponse.json({ error: "Webhook Error" }, { status: 400 });
    }

    // Handle the event
    switch (event.type) {
        case "checkout.session.completed": {
            const session = event.data.object;
            const userId =
                session.metadata.userId || session.client_reference_id;

            if (userId) {
                // Update user subscription status
                const { error } = await supabaseAdmin.from("users").upsert(
                    [
                        {
                            clerk_id: userId,
                            is_subscribed: true,
                            stripe_customer_id: session.customer,
                            stripe_subscription_id: session.subscription,
                        },
                    ],
                    {
                        onConflict: "clerk_id",
                    }
                );

                if (error) {
                    console.error("Error updating user subscription:", error);
                }
            }
            break;
        }

        case "customer.subscription.deleted":
        case "customer.subscription.updated": {
            const subscription = event.data.object;
            const isActive = subscription.status === "active";

            // Find user by stripe customer ID
            const { data: userData } = await supabaseAdmin
                .from("users")
                .select("clerk_id")
                .eq("stripe_customer_id", subscription.customer)
                .single();

            if (userData) {
                await supabaseAdmin
                    .from("users")
                    .update({ is_subscribed: isActive })
                    .eq("clerk_id", userData.clerk_id);
            }
            break;
        }

        default:
            console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
}
