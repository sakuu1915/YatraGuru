import express from "express";
import { saveTrip,getUserTrips, getAllTrips, getSavedTrips, deleteTrip } from "../controllers/tripController.js";

import { protect } from "../middleware/authMiddleware.js";


const router = express.Router();

router.post("/save", protect, saveTrip);

router.get("/all", protect, getUserTrips);
router.get("/admin/all", protect, getAllTrips);
router.get("/admin/saved", protect, getSavedTrips);

router.delete("/:id", protect, deleteTrip);

export default router;