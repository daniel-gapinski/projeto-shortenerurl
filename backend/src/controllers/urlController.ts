import { UrlService } from "../services/urlService.js";
import type { Request, Response } from "express";

const service = new UrlService();

class UrlController {

    async handle(req: Request, res: Response) {

        const { originalUrl } = req.body;

        if (!originalUrl) {
            return res.status(400).json({ error: "URL é obrigatória!" });
        }

        const code = await service.createShortUrl(originalUrl);

        const baseUrl = `${req.protocol}://${req.get("host")}`;
        const shortUrl = `${baseUrl}/${code}`;

        //const shortUrl = await service.createShortUrl(originalUrl)

        return res.status(201).json({
            originalUrl,
            shortUrl
        });
    }
}

export { UrlController };