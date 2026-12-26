
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { pool } from "../db.js";

// Resolve the migrations directory relative to this file.
// This avoids depending on the terminal's current working directory.
const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const migrationsDirectory = path.join(currentDirectory, "migrations");

async function runMigrations() {
    const client = await pool.connect();

    try {
        // Track completed migrations so they aren't executed twice.
        await client.query(`
            CREATE TABLE IF NOT EXISTS schema_migrations (
                id SERIAL PRIMARY KEY,
                filename VARCHAR(255) NOT NULL UNIQUE,
                executed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
            )
        `);

        // Read SQL files in alphabetical order.
        const files = (await readdir(migrationsDirectory))
            .filter((file) => file.endsWith(".sql"))
            .sort();

        for (const file of files) {
            const result = await client.query(
                "SELECT id FROM schema_migrations WHERE filename = $1",
                [file],
            );

            if (result.rowCount && result.rowCount > 0) {
                console.log(`Skipping already executed migration: ${file}`);
                continue;
            }

            const sql = await readFile(
                path.join(migrationsDirectory, file),
                "utf-8",
            );

            // Run each migration and record it as completed atomically.
            await client.query("BEGIN");

            try {
                await client.query(sql);

                await client.query(
                    "INSERT INTO schema_migrations (filename) VALUES ($1)",
                    [file],
                );

                await client.query("COMMIT");

                console.log(`Migration completed: ${file}`);
            } catch (error) {
                await client.query("ROLLBACK");
                throw error;
            }
        }

        console.log("Database migrations completed!");
    } finally {
        client.release();
        await pool.end();
    }
}

runMigrations().catch((error) => {
    console.error("Database migration failed:", error);
    process.exitCode = 1;
});
