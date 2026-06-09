import { ai } from "../llm/gemini.ts";
import {
    WebsiteSchema,
    type Website,
} from "../schemas.ts";
import { calculateUsageMetrics } from "../utils/costCalculator.ts";
import { WEBSITE_PROMPT } from "../prompts/websitePrompt.ts";

export async function createWebsite(
    request: string
): Promise<Website> {
    const prompt = `${WEBSITE_PROMPT} User Request: ${request}`;

    const model = "gemini-3.1-flash-lite";

    const response =
        await ai.models.generateContent({
            model,
            contents: prompt,
        });

    const metrics =
        calculateUsageMetrics(
            response,
            model
        );

    console.table(metrics);

    const text =
        response.text?.trim() ?? "";
    const cleaned = text
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

    const parsed =
        WebsiteSchema.parse(
            JSON.parse(cleaned)
        );

    return parsed;
}