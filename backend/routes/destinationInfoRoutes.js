import express from "express";
import { getDestinationInfo } from "../controllers/destinationInfoController.js";

const router = express.Router();

router.get("/:name", getDestinationInfo);

export default router;