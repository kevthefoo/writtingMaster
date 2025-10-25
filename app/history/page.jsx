"use client";

import { useEffect, useState } from "react";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Navigation from "@/components/Navigation";
import { FileText, Calendar, TrendingUp } from "lucide-react";
import { toast } from "@/components/ui/use-toast";

export default function HistoryPage() {
    const [submissions, setSubmissions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [userStatus, setUserStatus] = useState({ isSubscribed: false });

    useEffect(() => {
        async function fetchData() {
            try {
                const [submissionsRes, statusRes] = await Promise.all([
                    fetch("/api/submissions"),
                    fetch("/api/user-status"),
                ]);

                if (submissionsRes.ok) {
                    const data = await submissionsRes.json();
                    setSubmissions(data.submissions);
                }

                if (statusRes.ok) {
                    const status = await statusRes.json();
                    setUserStatus(status);
                }
            } catch (error) {
                toast({
                    title: "Error",
                    description: "Failed to load history",
                    variant: "destructive",
                });
            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, []);

    const getBandColor = (band) => {
        if (band >= 7) return "text-green-600";
        if (band >= 5.5) return "text-yellow-600";
        return "text-red-600";
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Navigation isSubscribed={userStatus.isSubscribed} />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold mb-2">
                        Submission History
                    </h1>
                    <p className="text-muted-foreground">
                        Review your past submissions and track your progress
                    </p>
                </div>

                {loading ? (
                    <div className="text-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                        <p className="mt-4 text-muted-foreground">
                            Loading your submissions...
                        </p>
                    </div>
                ) : submissions.length === 0 ? (
                    <Card>
                        <CardContent className="pt-6 text-center py-12">
                            <FileText className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-20" />
                            <h3 className="text-lg font-semibold mb-2">
                                No submissions yet
                            </h3>
                            <p className="text-muted-foreground">
                                Submit your first essay to see it here
                            </p>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="space-y-6">
                        {/* Statistics */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <Card>
                                <CardContent className="pt-6">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm text-muted-foreground">
                                                Total Submissions
                                            </p>
                                            <p className="text-3xl font-bold">
                                                {submissions.length}
                                            </p>
                                        </div>
                                        <FileText className="w-8 h-8 text-blue-600" />
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardContent className="pt-6">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm text-muted-foreground">
                                                Average Band
                                            </p>
                                            <p
                                                className={`text-3xl font-bold ${getBandColor(
                                                    submissions.reduce(
                                                        (sum, s) =>
                                                            sum +
                                                            s.overall_band,
                                                        0
                                                    ) / submissions.length
                                                )}`}
                                            >
                                                {(
                                                    submissions.reduce(
                                                        (sum, s) =>
                                                            sum +
                                                            s.overall_band,
                                                        0
                                                    ) / submissions.length
                                                ).toFixed(1)}
                                            </p>
                                        </div>
                                        <TrendingUp className="w-8 h-8 text-green-600" />
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardContent className="pt-6">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm text-muted-foreground">
                                                Highest Score
                                            </p>
                                            <p
                                                className={`text-3xl font-bold ${getBandColor(
                                                    Math.max(
                                                        ...submissions.map(
                                                            (s) =>
                                                                s.overall_band
                                                        )
                                                    )
                                                )}`}
                                            >
                                                {Math.max(
                                                    ...submissions.map(
                                                        (s) => s.overall_band
                                                    )
                                                )}
                                            </p>
                                        </div>
                                        <TrendingUp className="w-8 h-8 text-purple-600" />
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Submissions List */}
                        <div className="space-y-4">
                            {submissions.map((submission) => (
                                <Card key={submission.id}>
                                    <CardHeader>
                                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                                            <div>
                                                <CardTitle className="text-xl">
                                                    {submission.essay_type}{" "}
                                                    Essay
                                                </CardTitle>
                                                <CardDescription className="flex items-center gap-2 mt-1">
                                                    <Calendar className="w-4 h-4" />
                                                    {formatDate(
                                                        submission.created_at
                                                    )}
                                                </CardDescription>
                                            </div>
                                            <div className="text-left md:text-right">
                                                <p className="text-sm text-muted-foreground">
                                                    Overall Band
                                                </p>
                                                <p
                                                    className={`text-4xl font-bold ${getBandColor(
                                                        submission.overall_band
                                                    )}`}
                                                >
                                                    {submission.overall_band}
                                                </p>
                                            </div>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <Tabs
                                            defaultValue="scores"
                                            className="w-full"
                                        >
                                            <TabsList>
                                                <TabsTrigger value="scores">
                                                    Scores
                                                </TabsTrigger>
                                                <TabsTrigger value="essay">
                                                    Essay
                                                </TabsTrigger>
                                                <TabsTrigger value="feedback">
                                                    Feedback
                                                </TabsTrigger>
                                            </TabsList>

                                            <TabsContent
                                                value="scores"
                                                className="mt-4"
                                            >
                                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                                    <div className="text-center p-4 border rounded-lg">
                                                        <p className="text-xs text-muted-foreground mb-1">
                                                            Task Achievement
                                                        </p>
                                                        <p
                                                            className={`text-2xl font-bold ${getBandColor(
                                                                submission.task_achievement
                                                            )}`}
                                                        >
                                                            {
                                                                submission.task_achievement
                                                            }
                                                        </p>
                                                    </div>
                                                    <div className="text-center p-4 border rounded-lg">
                                                        <p className="text-xs text-muted-foreground mb-1">
                                                            Coherence
                                                        </p>
                                                        <p
                                                            className={`text-2xl font-bold ${getBandColor(
                                                                submission.coherence_cohesion
                                                            )}`}
                                                        >
                                                            {
                                                                submission.coherence_cohesion
                                                            }
                                                        </p>
                                                    </div>
                                                    <div className="text-center p-4 border rounded-lg">
                                                        <p className="text-xs text-muted-foreground mb-1">
                                                            Lexical
                                                        </p>
                                                        <p
                                                            className={`text-2xl font-bold ${getBandColor(
                                                                submission.lexical_resource
                                                            )}`}
                                                        >
                                                            {
                                                                submission.lexical_resource
                                                            }
                                                        </p>
                                                    </div>
                                                    <div className="text-center p-4 border rounded-lg">
                                                        <p className="text-xs text-muted-foreground mb-1">
                                                            Grammar
                                                        </p>
                                                        <p
                                                            className={`text-2xl font-bold ${getBandColor(
                                                                submission.grammatical_accuracy
                                                            )}`}
                                                        >
                                                            {
                                                                submission.grammatical_accuracy
                                                            }
                                                        </p>
                                                    </div>
                                                </div>
                                            </TabsContent>

                                            <TabsContent
                                                value="essay"
                                                className="mt-4"
                                            >
                                                <div className="p-4 bg-gray-50 rounded-lg max-h-96 overflow-y-auto">
                                                    <p className="text-sm whitespace-pre-wrap">
                                                        {submission.essay_text}
                                                    </p>
                                                </div>
                                            </TabsContent>

                                            <TabsContent
                                                value="feedback"
                                                className="mt-4 space-y-4"
                                            >
                                                {Object.entries(
                                                    submission.feedback || {}
                                                ).map(([key, value]) => (
                                                    <div
                                                        key={key}
                                                        className="space-y-2"
                                                    >
                                                        <h4 className="font-semibold capitalize text-sm">
                                                            {key
                                                                .replace(
                                                                    /([A-Z])/g,
                                                                    " $1"
                                                                )
                                                                .trim()}
                                                        </h4>
                                                        <p className="text-sm text-muted-foreground">
                                                            {value}
                                                        </p>
                                                    </div>
                                                ))}
                                            </TabsContent>
                                        </Tabs>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
