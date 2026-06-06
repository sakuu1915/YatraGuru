
import express from "express";
import passport from "passport";
const router = express.Router();
import jwt from "jsonwebtoken";

import {
  registerUser,
  loginUser,
  getMe,
  getAllUsers,  
} from "../controllers/authController.js";

import { protect , isAdmin} from "../middleware/authMiddleware.js";

// Public Routes
router.post("/register", registerUser);
router.post("/login", loginUser);

// Protected Route
router.get("/me", protect, getMe);

router.get(
  "/users",
  protect,
  isAdmin,
  getAllUsers
);

router.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
  })
);

router.get(
  "/google/callback",
  passport.authenticate("google", {
    session: false,
    failureRedirect: "/login",
  }),
  (req, res) => {
    const token = jwt.sign(
      { id: req.user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.redirect(
      `http://localhost:5173/login?token=${token}`
    );
  }
);

export default router;