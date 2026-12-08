import { ingestDocuments } from "./rag/ingest.js";
import { pool } from "./db.js";

async function main() {
  try {
    await ingestDocuments();
  } catch (error) {
    console.error(error);
  } finally {
    await pool.end();
  }
}

main();
