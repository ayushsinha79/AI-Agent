import { MODEL_PRICING } from "./pricing.ts";
import type { UsageMetrics } from "../types/metrics.ts";

export function calculateUsageMetrics(
    response: any,
    model: keyof typeof MODEL_PRICING
): UsageMetrics {

    const usage = response.usageMetadata;

    const promptTokens =
        usage?.promptTokenCount ?? 0;

    const completionTokens =
        usage?.candidatesTokenCount ?? 0;

    const totalTokens =
        usage?.totalTokenCount ?? 0;

    const pricing = MODEL_PRICING[model];

    const inputCost =
        (promptTokens / 1_000_000) *
        pricing.inputPerMillion;

    const outputCost =
        (completionTokens / 1_000_000) *
        pricing.outputPerMillion;

    return {
        model,

        promptTokens,
        completionTokens,
        totalTokens,

        inputCost,
        outputCost,

        totalCost:
            inputCost + outputCost,
    };
}