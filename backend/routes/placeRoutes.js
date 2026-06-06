import express from "express";
import { getPlaceDetails } from "../controllers/placeController.js";

const router = express.Router();

router.get("/place-details", getPlaceDetails);

export default router;