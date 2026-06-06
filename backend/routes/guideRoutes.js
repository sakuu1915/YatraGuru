import express from "express";
import { generateGuide } from "../controllers/guideController.js";

const router = express.Router();

router.get("/guide-ai/:slug", generateGuide);

export default router;