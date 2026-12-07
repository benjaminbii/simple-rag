import { createEmbedding } from "./rag/embeddings.js";

async function main(){
    const text = "The Pro plan costs $15 per month.";
    const embedding = await createEmbedding(text);

    console.log("Original text:", text);
    console.log("Embedding dimensions:", embedding.length);
    console.log("First 10 numbers:", embedding.slice(0, 10));
}

main().catch(console.error);