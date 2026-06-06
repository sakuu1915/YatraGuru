import express from "express";
const router = express.Router();

import {
  getDestinations,
  addDestination,
  updateDestination,
  deleteDestination,
  getDestinationInfo,
} from "../controllers/destinationController.js";


router.get("/destinations", getDestinations);
router.post("/destinations", addDestination);


router.post("/destination-info", getDestinationInfo);

router.put(
  "/destinations/:id",
  updateDestination
);

router.delete(
  "/destinations/:id",
  deleteDestination
);

export default router;