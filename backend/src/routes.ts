import { Router } from "express";
import { UrlController } from "./controllers/urlController.js";
import { redirectController } from "./controllers/redirectController.js";

const router = Router();

router.post("/shorten", new UrlController().handle);
router.get("/:shortUrl", new redirectController().handle);

export { router };