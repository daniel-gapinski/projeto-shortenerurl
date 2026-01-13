import redis from "../db/redis.js";
import { UrlRepository } from "../repositories/repository.js";
import { generateShortCode } from "../utils/idGenerator.js";

class UrlService {

    private repo: UrlRepository;

    constructor() {
        this.repo = new UrlRepository();
    }

    async createShortUrl(originalUrl: string): Promise<string> {
        while (true) {
            const shortcode = generateShortCode();

            try {
                await this.repo.create({
                    shortcode,
                    long_url: originalUrl,
                    created_at: new Date(),
                });

                await redis.set(shortcode, originalUrl, {
                    EX: 60 * 60 * 24 * 30
                });

                return shortcode;

            } catch (e: any) {
                if (e.code === 8704) {
                    continue;
                }
                throw e;
            }
        }
    }

}

export { UrlService };