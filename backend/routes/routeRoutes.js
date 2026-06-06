import express from "express";
import { getRoute } from "../controllers/routeController.js";

const router = express.Router();

router.get("/route", getRoute);

export default router;