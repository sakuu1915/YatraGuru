import Review from "../models/Review.js";

// ⭐ Add review

export const addReview = async (req, res) => {
  try {
    console.log("REVIEW BODY:", req.body);
    console.log("AUTHENTICATED USER:", req.user);

    const { place, rating, comment } = req.body;

    // Validate input
    if (!place || !rating || !comment?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Place, rating and comment are required",
      });
    }

    // Check authentication
    if (!req.user?._id) {
      return res.status(401).json({
        success: false,
        message: "User not authenticated",
      });
    }

    // Check duplicate review
    const existing = await Review.findOne({
      user: req.user._id,
      place,
    });

    if (existing) {
      return res.status(400).json({
        success: false,
        message: "You already reviewed this place",
      });
    }

    // Save review
    const review = await Review.create({
      user: req.user._id,
      place,
      rating,
      comment: comment.trim(),
    });

    return res.status(201).json({
      success: true,
      message: "Review added successfully",
      review,
    });

  } catch (err) {
    console.error("ADD REVIEW ERROR:", err);

    return res.status(500).json({
      success: false,
      message: err.message || "Error adding review",
    });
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