/**
 * Splits an article into smaller text sections for RAG retrieval.
 *
 * Smaller chunks help the assistant retrieve specific information
 * instead of passing an entire long article to the AI model.
 */
export function splitIntoChunks(
    text: string,
    maxLength = 1000,
    overlap = 150,
): string[] {
    if (maxLength <= 0 || overlap < 0 || overlap >= maxLength) {
        throw new Error("Invalid chunk length or overlap.");
    }

    const cleanedText = text.trim();

    if (!cleanedText) {
        return [];
    }

    const chunks: string[] = [];
    let start = 0;

    while (start < cleanedText.length) {
        let end = Math.min(start + maxLength, cleanedText.length);

        // Prefer ending at a paragraph or word boundary.
        if (end < cleanedText.length) {
            const paragraphBreak = cleanedText.lastIndexOf("\n\n", end);
            const wordBreak = cleanedText.lastIndexOf(" ", end);

            if (paragraphBreak > start + maxLength * 0.5) {
                end = paragraphBreak;
            } else if (wordBreak > start + maxLength * 0.5) {
                end = wordBreak;
            }
        }

        const chunk = cleanedText.slice(start, end).trim();

        if (chunk) {
            chunks.push(chunk);
        }

        if (end >= cleanedText.length) {
            break;
        }

        // Overlap preserves context between consecutive chunks.
        start = Math.max(end - overlap, start + 1);
    }

    return chunks;
}
