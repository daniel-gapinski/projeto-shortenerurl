import redis from "../db/redis.js";
import { UrlRepository } from "../repositories/repository.js";

class redirectService {

    private repo: UrlRepository

    constructor() {
        this.repo = new UrlRepository();
    }

    async execute(shortcode: string) {

        const cached = await redis.get(shortcode);
        if (cached) {
            return cached;
        }

        const url = await this.repo.findByCode(shortcode);

        if (!url) {
            return null;
        }

        await redis.set(shortcode, url.long_url), {
            EX: 60 * 50 * 24 * 30
        }

        return url.long_url;
    }
}

export { redirectService };