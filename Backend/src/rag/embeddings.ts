import { pipeline } from "@huggingface/transformers";

let embeddingPipeline: Awaited<ReturnType<typeof pipeline>> | null = null;

/**
 * Loads the feature extraction model once and reuses it.
 * Caching avoids repeatedly loading the model for every question.
 */
async function getEmbeddingPipeline() {
  if (!embeddingPipeline) {
    embeddingPipeline = await pipeline(
      "feature-extraction",
      "Xenova/all-MiniLM-L6-v2",
    );
  }

  return embeddingPipeline;
}

/**
 * Converts text into a normalized 384-dimensional embedding.
 */
export async function createEmbedding(text: string): Promise<number[]> {
  const extractor = await getEmbeddingPipeline();

  const output = await extractor(text, {
    pooling: "mean",
    normalize: true,
  });

  return Array.from(output.data as Float32Array);
}
