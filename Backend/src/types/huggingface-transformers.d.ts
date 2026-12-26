declare module "@huggingface/transformers" {
    export function pipeline(
        task: "feature-extraction",
        model: string,
    ): Promise<{
        (
            text: string,
            options?: {
                pooling?: "mean" | "cls" | "max";
                normalize?: boolean;
            },
        ): Promise<{
            data: Float32Array;
        }>;
    }>;
}
