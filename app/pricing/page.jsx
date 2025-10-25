"use client";

import { useState } from "react";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import { Check, Loader2 } from "lucide-react";
import { toast } from "@/components/ui/use-toast";

export default function PricingPage() {
    const [loading, setLoading] = useState(null);

    const handleSubscribe = async (priceId) => {
        setLoading(priceId);

        try {
            const response = await fetch("/api/create-checkout-session", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ priceId }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.error || "Failed to create checkout session"
                );
            }

            // Redirect to Stripe Checkout
            window.location.href = data.url;
        } catch (error) {
            toast({
                title: "Error",
                description: error.message || "Failed to start checkout",
                variant: "destructive",
            });
            setLoading(null);
        }
    };

    const plans = [
        {
            name: "Monthly",
            price: "$9.99",
            period: "/month",
            priceId:
                process.env.NEXT_PUBLIC_STRIPE_PRICE_ID_MONTHLY ||
                "price_monthly",
            features: [
                "Unlimited essay submissions",
                "Detailed IELTS band scoring",
                "Comprehensive feedback",
                "Task 1 & Task 2 support",
                "Progress tracking",
                "Submission history",
            ],
        },
        {
            name: "Yearly",
            price: "$99.99",
            period: "/year",
            priceId:
                process.env.NEXT_PUBLIC_STRIPE_PRICE_ID_YEARLY ||
                "price_yearly",
            popular: true,
            savings: "Save $20",
            features: [
                "Unlimited essay submissions",
                "Detailed IELTS band scoring",
                "Comprehensive feedback",
                "Task 1 & Task 2 support",
                "Progress tracking",
                "Submission history",
                "Priority support",
                "2 months free",
            ],
        },
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            <Navigation isSubscribed={false} />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold mb-4">
                        Choose Your Plan
                    </h1>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        Get unlimited access to professional IELTS writing
                        feedback
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {plans.map((plan) => (
                        <Card
                            key={plan.name}
                            className={
                                plan.popular
                                    ? "border-blue-600 border-2 relative"
                                    : ""
                            }
                        >
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                                    <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                                        Most Popular
                                    </span>
                                </div>
                            )}

                            <CardHeader className="text-center pb-8 pt-8">
                                <CardTitle className="text-2xl mb-2">
                                    {plan.name}
                                </CardTitle>
                                {plan.savings && (
                                    <div className="mb-2">
                                        <span className="text-green-600 font-semibold text-sm">
                                            {plan.savings}
                                        </span>
                                    </div>
                                )}
                                <div className="mt-4">
                                    <span className="text-5xl font-bold">
                                        {plan.price}
                                    </span>
                                    <span className="text-muted-foreground">
                                        {plan.period}
                                    </span>
                                </div>
                            </CardHeader>

                            <CardContent className="space-y-6">
                                <ul className="space-y-3">
                                    {plan.features.map((feature) => (
                                        <li
                                            key={feature}
                                            className="flex items-center gap-3"
                                        >
                                            <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                                            <span className="text-sm">
                                                {feature}
                                            </span>
                                        </li>
                                    ))}
                                </ul>

                                <Button
                                    onClick={() =>
                                        handleSubscribe(plan.priceId)
                                    }
                                    disabled={loading !== null}
                                    className="w-full"
                                    size="lg"
                                    variant={
                                        plan.popular ? "default" : "outline"
                                    }
                                >
                                    {loading === plan.priceId ? (
                                        <>
                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                            Processing...
                                        </>
                                    ) : (
                                        "Subscribe Now"
                                    )}
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* FAQ Section */}
                <div className="mt-20 max-w-3xl mx-auto">
                    <h2 className="text-3xl font-bold text-center mb-8">
                        Frequently Asked Questions
                    </h2>
                    <div className="space-y-6">
                        <div>
                            <h3 className="font-semibold mb-2">
                                What happens after my free trial?
                            </h3>
                            <p className="text-muted-foreground text-sm">
                                After using your one free analysis, you'll need
                                to subscribe to continue getting feedback on
                                your essays.
                            </p>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-2">
                                Can I cancel anytime?
                            </h3>
                            <p className="text-muted-foreground text-sm">
                                Yes! You can cancel your subscription at any
                                time. You'll continue to have access until the
                                end of your billing period.
                            </p>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-2">
                                How accurate is the feedback?
                            </h3>
                            <p className="text-muted-foreground text-sm">
                                Our AI is trained on official IELTS band
                                descriptors and provides detailed feedback
                                similar to what you'd receive from an IELTS
                                examiner.
                            </p>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-2">
                                Do you support both Task 1 and Task 2?
                            </h3>
                            <p className="text-muted-foreground text-sm">
                                Yes! Our system supports both IELTS Writing Task
                                1 and Task 2 essays.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
