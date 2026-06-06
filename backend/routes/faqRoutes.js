import express from "express";
const router = express.Router();

import {
  getFAQs,
  createFAQ,
} from "../controllers/faqController.js";

router.get("/", getFAQs);

router.post("/", createFAQ);

export default router;