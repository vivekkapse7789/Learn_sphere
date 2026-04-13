
import { GoogleGenAI } from "@google/genai";
import { Course } from '../types';

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GOOGLE_GENAI_API_KEY
});

export const getCourseRecommendation = async (
    userInput: string,
    courses: Course[]
): Promise<string> => {
    try {
        const courseList = courses
            .map(c => `- ${c.name}: ${c.description}`)
            .join('\n');

        const prompt = `
            You are a helpful course advisor for an online learning platform called LearnSphere.
            A user is asking for a course recommendation.
            User's request: "${userInput}"

            Based on the user's request, analyze the following available courses and recommend the most suitable one(s).
            Explain briefly why the course is a good fit. If no course is a good fit, explain why and suggest what they might look for elsewhere.
            Keep your response concise and friendly.

            Available Courses:
            ${courseList}
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        
        return response.text;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        return "Sorry, I'm having trouble providing a recommendation right now. Please try again later.";
    }
};
