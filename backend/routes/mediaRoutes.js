import express from "express";
import getDestinationMedia  from "../controllers/mediaController.js";

const router = express.Router();

router.get("/media", getDestinationMedia);

export default router;