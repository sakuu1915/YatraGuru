import express from "express";
import { chatFlow } from "../controllers/chatController.js";

const router = express.Router();
router.post("/", chatFlow);

export default router;