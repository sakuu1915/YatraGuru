import express from "express";
import { generateExperiences } from "../controllers/aiController.js";

const router = express.Router();

router.post("/experience-ai", generateExperiences);

export default router;