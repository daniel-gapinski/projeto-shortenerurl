import type { Request, Response } from "express";
import { redirectService } from "../services/redirectService.js";
class redirectController {

    async handle(req: Request, res: Response) {

        const redirect = new redirectService();
        const { shortUrl } = req.params;

        if (!shortUrl || typeof shortUrl !== "string") {
            return res.status(400).json({ error: "Short URL inválido" });
        }

        const longUrl = await redirect.execute(shortUrl);

        if (!longUrl) {
            return res.status(404).json({ error: "URL não encontrada!" });
        }

        return res.redirect(longUrl);
    }
}

export { redirectController };