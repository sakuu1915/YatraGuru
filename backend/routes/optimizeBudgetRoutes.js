import express from "express";
import { optimizeBudget } from "../controllers/budgetController.js";

const router = express.Router();

router.post("/", optimizeBudget);

export default router;