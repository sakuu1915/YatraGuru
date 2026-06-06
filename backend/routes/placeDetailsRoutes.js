import express from "express";
import { getPlaceDetails } from "../controllers/placeDetailsController.js";

const router = express.Router();

router.get("/place-details", getPlaceDetails);

export default router;