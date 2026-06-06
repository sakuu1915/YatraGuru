import express from "express";
const router = express.Router();

import {
  addFavorite,
  getFavorites,
  removeFavorite,
} from "../controllers/favoriteController.js";

import { protect } from "../middleware/authMiddleware.js";

// 🔐 ALL ROUTES PROTECTED
router.post("/", protect, addFavorite);
router.get("/", protect, getFavorites);
router.delete("/:id", protect, removeFavorite);

export default router;