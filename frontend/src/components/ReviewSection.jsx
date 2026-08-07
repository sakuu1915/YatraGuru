import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { motion } from "framer-motion";

const ReviewSection = ({ place }) => {
  const [reviews, setReviews] = useState([]);
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(5);
  const [loading, setLoading] = useState(false);

  const token =
    localStorage.getItem("token") ||
    sessionStorage.getItem("token");

  // ✅ FIXED API
  const API = `${import.meta.env.VITE_API_URL}/api/reviews/${encodeURIComponent(
    place
  )}`;

  /* ⭐ FETCH REVIEWS */
  const fetchReviews = async () => {
    try {
      const res = await axios.get(API);

      setReviews(res.data || []);
    } catch (err) {
      console.log(err);
      toast.error("Failed to fetch reviews");
    }
  };

  useEffect(() => {
    if (place) {
      fetchReviews();
    }
  }, [place]);

  /* ⭐ SUBMIT REVIEW */
  const handleSubmit = async () => {
    if (!token) {
      toast.error(
        "⚠ You are not logged in. Login to add review."
      );
      return;
    }

    if (!comment.trim()) {
      toast.warning("Please write review");
      return;
    }

    try {
      setLoading(true);

      await axios.post(
        `${import.meta.env.VITE_API_URL}/api/reviews`,
        {
          place,
          rating,
          comment,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("💖 Thank you for your review!");

      setComment("");
      setRating(5);

      fetchReviews();
    } catch (err) {
      console.log(err);

      toast.error(
        err.response?.data?.message ||
          "Failed to submit review"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-10 bg-white rounded-3xl shadow-2xl p-6 border"
    >
      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          ⭐ Traveler Reviews
        </h2>

        <div className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-semibold">
          {reviews.length} Reviews
        </div>
      </div>

      {/* REVIEW LIST */}
      <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2">
        {reviews.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-gray-400 text-lg">
              No reviews yet ✨
            </p>
            <p className="text-sm text-gray-500 mt-1">
              Be the first traveler to review this place
            </p>
          </div>
        ) : (
          reviews.map((r, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.02 }}
              className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-2xl border shadow-sm"
            >
              <div className="flex justify-between items-center mb-2">
                <h4 className="font-semibold text-gray-700">
                  👤 {r.user?.name || "Traveler"}
                </h4>

                <div className="text-yellow-500">
                  {"⭐".repeat(r.rating)}
                </div>
              </div>

              <p className="text-gray-600 text-sm">
                {r.comment}
              </p>

              <p className="text-xs text-gray-400 mt-2">
                {new Date(r.createdAt).toLocaleDateString()}
              </p>
            </motion.div>
          ))
        )}
      </div>

      {/* ADD REVIEW */}
      <div className="mt-8 bg-gray-50 p-5 rounded-2xl border">
        <h3 className="font-bold text-lg mb-4 text-gray-700">
          ✍ Add Your Review
        </h3>

        {/* RATING */}
        <div className="mb-4">
          <label className="text-sm font-medium text-gray-600 block mb-2">
            Rating
          </label>

          <select
            value={rating}
            onChange={(e) =>
              setRating(Number(e.target.value))
            }
            className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-400"
          >
            {[1, 2, 3, 4, 5].map((r) => (
              <option key={r} value={r}>
                {r} ⭐
              </option>
            ))}
          </select>
        </div>

        {/* COMMENT */}
        <div className="mb-4">
          <textarea
            rows="4"
            placeholder="Share your travel experience..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="w-full border rounded-xl p-4 outline-none resize-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* BUTTON */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          className={`w-full py-3 rounded-xl text-white font-semibold transition-all duration-300 ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:scale-[1.02]"
          }`}
        >
          {loading ? "Submitting..." : "⭐ Submit Review"}
        </button>
      </div>
    </motion.div>
  );
};

export default ReviewSection;