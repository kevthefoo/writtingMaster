"use client";

import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/components/ui/use-toast";
import {
    Loader2,
    FileText,
    Award,
    CheckCircle2,
    AlertCircle,
} from "lucide-react";

export default function WritingAnalyzer({ userStatus }) {
    const [text, setText] = useState("");
    const [essayType, setEssayType] = useState("Task 2");
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [result, setResult] = useState(null);

    const handleAnalyze = async () => {
        if (!text.trim() || text.length < 50) {
            toast({
                title: "Error",
                description: "Please write at least 50 characters.",
                variant: "destructive",
            });
            return;
        }

        setIsAnalyzing(true);
        setResult(null);

        try {
            const response = await fetch("/api/analyze", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ text, essayType }),
            });

            const data = await response.json();

            if (!response.ok) {
                if (data.needsSubscription) {
                    toast({
                        title: "Free Trial Used",
                        description:
                            "Please subscribe to continue using our service.",
                        variant: "destructive",
                    });
                    return;
                }
                throw new Error(data.error || "Failed to analyze");
            }

            setResult(data.analysis);
            toast({
                title: "Analysis Complete!",
                description: "Your writing has been analyzed successfully.",
            });
        } catch (error) {
            toast({
                title: "Error",
                description:
                    error.message ||
                    "Failed to analyze your writing. Please try again.",
                variant: "destructive",
            });
        } finally {
            setIsAnalyzing(false);
        }
    };

    const getBandColor = (band) => {
        if (band >= 7) return "text-green-600";
        if (band >= 5.5) return "text-yellow-600";
        return "text-red-600";
    };

    return (
        <div className="w-full max-w-7xl mx-auto px-4 py-8">
            <div className="mb-8 text-center">
                <h1 className="text-4xl font-bold mb-2">
                    IELTS Writing Master
                </h1>
                <p className="text-muted-foreground">
                    Get professional feedback on your IELTS writing
                </p>
                {!userStatus?.isSubscribed && (
                    <p className="mt-2 text-sm text-amber-600">
                        {userStatus?.canUseFree
                            ? "🎁 You have 1 free analysis remaining"
                            : "⚠️ Free trial used. Subscribe to continue."}
                    </p>
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Input Section */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <FileText className="w-5 h-5" />
                            Your Essay
                        </CardTitle>
                        <CardDescription>
                            Write or paste your IELTS essay below (minimum 50
                            characters)
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <label className="text-sm font-medium mb-2 block">
                                Essay Type
                            </label>
                            <Tabs
                                value={essayType}
                                onValueChange={setEssayType}
                                className="w-full"
                            >
                                <TabsList className="w-full">
                                    <TabsTrigger
                                        value="Task 1"
                                        className="flex-1"
                                    >
                                        Task 1
                                    </TabsTrigger>
                                    <TabsTrigger
                                        value="Task 2"
                                        className="flex-1"
                                    >
                                        Task 2
                                    </TabsTrigger>
                                </TabsList>
                            </Tabs>
                        </div>

                        <div>
                            <label className="text-sm font-medium mb-2 block">
                                Essay Text ({text.length} characters)
                            </label>
                            <Textarea
                                placeholder="Write your essay here..."
                                value={text}
                                onChange={(e) => setText(e.target.value)}
                                className="min-h-[400px] resize-none"
                            />
                        </div>

                        <Button
                            onClick={handleAnalyze}
                            disabled={isAnalyzing || text.length < 50}
                            className="w-full"
                            size="lg"
                        >
                            {isAnalyzing ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Analyzing...
                                </>
                            ) : (
                                "Analyze My Writing"
                            )}
                        </Button>
                    </CardContent>
                </Card>

                {/* Results Section */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Award className="w-5 h-5" />
                            Analysis Results
                        </CardTitle>
                        <CardDescription>
                            Detailed feedback based on IELTS standards
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {!result ? (
                            <div className="flex flex-col items-center justify-center h-[500px] text-center text-muted-foreground">
                                <Award className="w-16 h-16 mb-4 opacity-20" />
                                <p>
                                    Submit your essay to see detailed analysis
                                    and feedback
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-6">
                                {/* Overall Band Score */}
                                <div className="text-center p-6 bg-primary/5 rounded-lg">
                                    <p className="text-sm text-muted-foreground mb-2">
                                        Overall Band Score
                                    </p>
                                    <p
                                        className={`text-6xl font-bold ${getBandColor(
                                            result.overallBand
                                        )}`}
                                    >
                                        {result.overallBand}
                                    </p>
                                </div>

                                {/* Individual Scores */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-4 border rounded-lg">
                                        <p className="text-xs text-muted-foreground mb-1">
                                            Task Achievement
                                        </p>
                                        <p
                                            className={`text-2xl font-bold ${getBandColor(
                                                result.taskAchievement
                                            )}`}
                                        >
                                            {result.taskAchievement}
                                        </p>
                                    </div>
                                    <div className="p-4 border rounded-lg">
                                        <p className="text-xs text-muted-foreground mb-1">
                                            Coherence & Cohesion
                                        </p>
                                        <p
                                            className={`text-2xl font-bold ${getBandColor(
                                                result.coherenceCohesion
                                            )}`}
                                        >
                                            {result.coherenceCohesion}
                                        </p>
                                    </div>
                                    <div className="p-4 border rounded-lg">
                                        <p className="text-xs text-muted-foreground mb-1">
                                            Lexical Resource
                                        </p>
                                        <p
                                            className={`text-2xl font-bold ${getBandColor(
                                                result.lexicalResource
                                            )}`}
                                        >
                                            {result.lexicalResource}
                                        </p>
                                    </div>
                                    <div className="p-4 border rounded-lg">
                                        <p className="text-xs text-muted-foreground mb-1">
                                            Grammar
                                        </p>
                                        <p
                                            className={`text-2xl font-bold ${getBandColor(
                                                result.grammaticalAccuracy
                                            )}`}
                                        >
                                            {result.grammaticalAccuracy}
                                        </p>
                                    </div>
                                </div>

                                {/* Detailed Feedback */}
                                <Tabs
                                    defaultValue="strengths"
                                    className="w-full"
                                >
                                    <TabsList className="w-full">
                                        <TabsTrigger
                                            value="strengths"
                                            className="flex-1"
                                        >
                                            Strengths
                                        </TabsTrigger>
                                        <TabsTrigger
                                            value="weaknesses"
                                            className="flex-1"
                                        >
                                            Improvements
                                        </TabsTrigger>
                                        <TabsTrigger
                                            value="feedback"
                                            className="flex-1"
                                        >
                                            Detailed
                                        </TabsTrigger>
                                    </TabsList>

                                    <TabsContent
                                        value="strengths"
                                        className="space-y-3 mt-4"
                                    >
                                        {result.strengths?.map(
                                            (strength, idx) => (
                                                <div
                                                    key={idx}
                                                    className="flex gap-2"
                                                >
                                                    <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                                                    <p className="text-sm">
                                                        {strength}
                                                    </p>
                                                </div>
                                            )
                                        )}
                                    </TabsContent>

                                    <TabsContent
                                        value="weaknesses"
                                        className="space-y-4 mt-4"
                                    >
                                        {result.weaknesses?.map(
                                            (weakness, idx) => (
                                                <div
                                                    key={idx}
                                                    className="border-l-4 border-amber-500 pl-4 py-2"
                                                >
                                                    <div className="flex gap-2 mb-2">
                                                        <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                                                        <p className="text-sm font-medium">
                                                            {weakness.issue}
                                                        </p>
                                                    </div>
                                                    <p className="text-sm text-green-700 bg-green-50 p-2 rounded">
                                                        ✓ {weakness.correction}
                                                    </p>
                                                </div>
                                            )
                                        )}
                                    </TabsContent>

                                    <TabsContent
                                        value="feedback"
                                        className="space-y-4 mt-4"
                                    >
                                        {Object.entries(
                                            result.feedback || {}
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

                                {/* Suggestions */}
                                {result.suggestions &&
                                    result.suggestions.length > 0 && (
                                        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                                            <h4 className="font-semibold mb-2 text-sm">
                                                💡 Suggestions for Improvement
                                            </h4>
                                            <ul className="space-y-1">
                                                {result.suggestions.map(
                                                    (suggestion, idx) => (
                                                        <li
                                                            key={idx}
                                                            className="text-sm text-blue-900"
                                                        >
                                                            • {suggestion}
                                                        </li>
                                                    )
                                                )}
                                            </ul>
                                        </div>
                                    )}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
