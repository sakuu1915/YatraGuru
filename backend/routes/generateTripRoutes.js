import express from "express";
import { generateTrip } from "../controllers/generateTripController.js";

const router = express.Router();

router.post(
  "/generate-trip",
  generateTrip
);

export default router;