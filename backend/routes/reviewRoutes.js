import express from "express";
const router = express.Router();

import {
  addReview,
  getReviews,
  getAllReviews,
  deleteReview,
} from "../controllers/reviewController.js";

import { protect, isAdmin } from "../middleware/authMiddleware.js";

// 🔐 Protected
router.post("/", protect, addReview);

// 🌍 Public (anyone can see reviews)
router.get("/:place", getReviews);

router.get("/", getAllReviews);

router.delete(
  "/:id",
  protect,
  isAdmin,
  deleteReview
);

export default router;