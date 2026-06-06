import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    place: String,
    rating: Number,
    comment: String,
  },
  { timestamps: true }
);

export default mongoose.model("Review", reviewSchema);