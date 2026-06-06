import dotenv from "dotenv";
dotenv.config();

import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";
import session from "express-session";
import passport from "passport";


import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import hotelRoutes from "./routes/hotelRoutes.js";
import routeRoutes from "./routes/routeRoutes.js";
import itineraryRoutes from "./routes/itineraryRoutes.js";
import editRoutes from "./routes/editRoutes.js"; // ✅ FIX
import optimizeBudgetRoutes from "./routes/optimizeBudgetRoutes.js"; // ✅ FIX
import destinationRoutes from "./routes/destinationRoutes.js";
import destinationInfoRoutes from "./routes/destinationInfoRoutes.js";
import mediaRoutes from "./routes/mediaRoutes.js";
import tripRoutes from "./routes/tripRoutes.js";
import placeDetailsRoutes from "./routes/placeDetailsRoutes.js";
import { getCoordinates } from "./controllers/geocodeController.js";
import { createDefaultAdmin } from "./utils/createDefaultAdmin.js";
import placeRoutes from "./routes/placeRoutes.js";
import favoriteRoutes from "./routes/favoriteRoutes.js";
import faqRoutes from "./routes/faqRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";
import generateTripRoutes from "./routes/generateTripRoutes.js";
import guideRoutes from "./routes/guideRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";

await import("./config/passport.js");

connectDB();
await createDefaultAdmin();

const app = express();
const router = express.Router();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

global.io = io; // 🔥 access anywhere

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  session({
    secret: "keyboardcat",
    resave: false,
    saveUninitialized: false,
  })
);

app.use(passport.initialize());
app.use(passport.session());

app.get("/", (req, res) => {
  res.send("API is running...");
});

/* ROUTES */
app.use("/api/auth", authRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/hotels", hotelRoutes);
app.use("/api", routeRoutes);
app.use("/api/trip", tripRoutes);
app.use("/api/itinerary", itineraryRoutes);
app.use("/api/edit-itinerary", editRoutes); // ✅ FIXED
app.use("/api/optimize", optimizeBudgetRoutes);
app.use("/api", destinationRoutes);
app.use("/api/destination-info", destinationInfoRoutes);
app.use("/api", mediaRoutes);
app.use("/api", placeDetailsRoutes);
app.use("/api", placeRoutes);
app.use("/api/favorites", favoriteRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/faqs", faqRoutes);
app.use("/api", generateTripRoutes); 
app.use("/api", guideRoutes);
app.use("/api", aiRoutes);

/* GEO */
router.get("/geocode", getCoordinates);
app.use("/api", router);

const PORT = process.env.PORT || 7000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});