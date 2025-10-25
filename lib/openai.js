import OpenAI from "openai";

export const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function analyzeWriting(writingText, essayType = "Task 2") {
    const prompt = `You are an IELTS examiner. Analyze the following ${essayType} essay according to IELTS writing band descriptors. 
  
Essay:
${writingText}

Please provide:
1. Overall Band Score (0-9)
2. Individual scores for:
   - Task Achievement/Response (0-9)
   - Coherence and Cohesion (0-9)
   - Lexical Resource (0-9)
   - Grammatical Range and Accuracy (0-9)
3. Detailed feedback for each criterion
4. Specific examples of strengths
5. Specific examples of weaknesses with corrections
6. Suggestions for improvement

Format your response as JSON with the following structure:
{
  "overallBand": number,
  "taskAchievement": number,
  "coherenceCohesion": number,
  "lexicalResource": number,
  "grammaticalAccuracy": number,
  "feedback": {
    "taskAchievement": "detailed feedback",
    "coherenceCohesion": "detailed feedback",
    "lexicalResource": "detailed feedback",
    "grammaticalAccuracy": "detailed feedback"
  },
  "strengths": ["strength 1", "strength 2"],
  "weaknesses": [
    {"issue": "description", "correction": "suggested fix"},
    {"issue": "description", "correction": "suggested fix"}
  ],
  "suggestions": ["suggestion 1", "suggestion 2"]
}`;

    try {
        const response = await openai.chat.completions.create({
            model: "gpt-4o",
            messages: [
                {
                    role: "system",
                    content:
                        "You are an experienced IELTS examiner. Provide detailed, constructive feedback following official IELTS band descriptors.",
                },
                {
                    role: "user",
                    content: prompt,
                },
            ],
            temperature: 0.7,
            response_format: { type: "json_object" },
        });

        const result = JSON.parse(response.choices[0].message.content);
        return result;
    } catch (error) {
        console.error("Error analyzing writing:", error);
        throw error;
    }
}
