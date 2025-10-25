import { SignInButton, SignUpButton, SignedIn, SignedOut } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Award, TrendingUp, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function Home() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
            {/* Hero Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
                <div className="text-center">
                    <h1 className="text-5xl sm:text-6xl font-bold tracking-tight mb-6">
                        Master Your{" "}
                        <span className="text-blue-600">IELTS Writing</span>
                    </h1>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                        Get instant, professional feedback on your IELTS essays
                        powered by advanced AI. Improve your band score with
                        detailed analysis based on official IELTS standards.
                    </p>

                    <SignedOut>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <SignUpButton mode="modal">
                                <Button size="lg" className="text-lg px-8">
                                    Start Free Trial
                                </Button>
                            </SignUpButton>
                            <SignInButton mode="modal">
                                <Button
                                    size="lg"
                                    variant="outline"
                                    className="text-lg px-8"
                                >
                                    Sign In
                                </Button>
                            </SignInButton>
                        </div>
                        <p className="text-sm text-muted-foreground mt-4">
                            🎁 Get 1 free analysis • No credit card required
                        </p>
                    </SignedOut>

                    <SignedIn>
                        <Link href="/dashboard">
                            <Button size="lg" className="text-lg px-8">
                                Go to Dashboard
                            </Button>
                        </Link>
                    </SignedIn>
                </div>
            </div>

            {/* Features Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <h2 className="text-3xl font-bold text-center mb-12">
                    Why Choose Writing Master?
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <Card>
                        <CardContent className="pt-6">
                            <div className="mb-4 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                <Award className="w-6 h-6 text-blue-600" />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">
                                IELTS Standard Scoring
                            </h3>
                            <p className="text-muted-foreground">
                                Get accurate band scores (0-9) for all four
                                criteria: Task Achievement, Coherence &
                                Cohesion, Lexical Resource, and Grammatical
                                Range & Accuracy.
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="pt-6">
                            <div className="mb-4 w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                                <BookOpen className="w-6 h-6 text-green-600" />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">
                                Detailed Feedback
                            </h3>
                            <p className="text-muted-foreground">
                                Receive comprehensive feedback with specific
                                examples, corrections, and actionable
                                suggestions to improve your writing.
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="pt-6">
                            <div className="mb-4 w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                                <TrendingUp className="w-6 h-6 text-purple-600" />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">
                                Track Your Progress
                            </h3>
                            <p className="text-muted-foreground">
                                Save all your submissions and see your
                                improvement over time. Review past feedback
                                anytime.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* How It Works */}
            <div className="bg-gray-50 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-12">
                        How It Works
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {[
                            {
                                step: "1",
                                title: "Write Your Essay",
                                desc: "Type or paste your IELTS essay",
                            },
                            {
                                step: "2",
                                title: "Submit for Analysis",
                                desc: "Our AI analyzes your writing",
                            },
                            {
                                step: "3",
                                title: "Get Detailed Feedback",
                                desc: "Receive comprehensive scoring",
                            },
                            {
                                step: "4",
                                title: "Improve & Retry",
                                desc: "Apply feedback and improve",
                            },
                        ].map((item) => (
                            <div key={item.step} className="text-center">
                                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                                    {item.step}
                                </div>
                                <h3 className="font-semibold mb-2">
                                    {item.title}
                                </h3>
                                <p className="text-sm text-muted-foreground">
                                    {item.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
                <h2 className="text-3xl font-bold mb-4">
                    Ready to Improve Your IELTS Score?
                </h2>
                <p className="text-xl text-muted-foreground mb-8">
                    Join thousands of students improving their writing skills
                </p>
                <SignedOut>
                    <SignUpButton mode="modal">
                        <Button size="lg" className="text-lg px-8">
                            Get Started Now
                        </Button>
                    </SignUpButton>
                </SignedOut>
            </div>
        </div>
    );
}
