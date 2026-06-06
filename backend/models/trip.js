import mongoose from "mongoose";

const tripSchema = new mongoose.Schema(
  {
    itinerary: Object,

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    status: {
      type: String,
      enum: ["generated", "saved"],
      default: "generated",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Trip", tripSchema);