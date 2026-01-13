import client from "../db/cassandra.js";
import type { Url } from "./urlTypes.js";

export class UrlRepository {
    async create(url: Url): Promise<void> {
        const query = `
      INSERT INTO url (shortcode, long_url, created_at) VALUES (?, ?, ?)
    `;

        await client.execute(
            query,
            [url.shortcode, url.long_url, url.created_at],
            { prepare: true }
        );
    }

    async findByCode(shortcode: string): Promise<Url | null> {
        const query = `SELECT * FROM url WHERE shortcode = ?`;

        const result = await client.execute(query, [shortcode], { prepare: true });

        if (!result.rows.length) {
            return null;
        }

        const row = result.rows[0]!;

        return {
            shortcode: row.shortcode,
            long_url: row.long_url,
            created_at: row.created_at,
        };
    }
}
