export interface UsageMetrics {
    model: string;
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;

    inputCost: number;
    outputCost: number;
    totalCost: number;
}