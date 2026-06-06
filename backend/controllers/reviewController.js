import Review from "../models/Review.js";

// ⭐ Add review
export const addReview = async (req, res) => {
  try {
    const { place, rating, comment } = req.body;
    const existing = await Review.findOne({
      user: req.user._id,
      place,
    });
     if (existing) {
      return res.status(400).json({
        message: "You already reviewed this place",
      });
    }

    const review = await Review.create({
      user: req.user._id,
      place,
      rating,
      comment,
    });

    res.status(201).json(review);
  } catch (err) {
    res.status(500).json({ message: "Error adding review" });
  }
};

// 📄 Get reviews
export const getReviews = async (req, res) => {
  try {
    const reviews = await Review.find({
      place: req.params.place,
    }).populate("user", "name");

    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: "Error fetching reviews" });
  }
};

export const getAllReviews = async (req, res) => {
  try {
    const reviews = await Review.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.json(reviews);
  } catch (err) {
    res.status(500).json({
      message: "Failed to fetch reviews",
    });
  }
};

export const deleteReview = async (req, res) => {
  try {
    const { id } = req.params;

    const review = await Review.findByIdAndDelete(id);

    if (!review) {
      return res.status(404).json({
        message: "Review not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Review deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to delete review",
    });
  }
};