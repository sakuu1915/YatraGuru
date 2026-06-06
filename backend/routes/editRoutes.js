import express from "express";
import { editItinerary } from "../controllers/editController.js";

const router = express.Router();

router.post("/", editItinerary);

export default router;