import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { FaTrash, FaStar } from "react-icons/fa";

export default function Reviews() {
  const [reviews, setReviews] = useState([]);

  // ✅ Get logged user
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchReviews();
  }, []);

  // ✅ Fetch Reviews
  const fetchReviews = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/reviews`);

      setReviews(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // ✅ Delete Review
  const deleteReview = async (id) => {
    // ✅ Confirmation Popup
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this review?",
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      await axios.delete(`${import.meta.env.VITE_API_URL}/api/reviews/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // ✅ Success Message
      alert("✅ Review deleted successfully");

      fetchReviews();
    } catch (err) {
      console.log(err);

      alert("❌ Failed to delete review");
    }
  };

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-500 text-white p-8 rounded-3xl shadow-xl">
        <h1 className="text-4xl font-bold">⭐ User Reviews</h1>

        <p className="mt-2 opacity-90">
          See what travelers are saying about destinations and trips.
        </p>
      </div>

      {/* EMPTY */}
      {reviews.length === 0 ? (
        <div className="bg-white p-8 rounded-3xl shadow text-center text-gray-500">
          No Reviews Found
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {reviews.map((review) => (
            <motion.div
              key={review._id}
              whileHover={{
                scale: 1.02,
                y: -5,
              }}
              className="relative bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden"
            >
              {/* TOP BAR */}
              <div className="bg-gradient-to-r from-blue-500 to-indigo-600 h-3"></div>

              <div className="p-6">
                {/* USER INFO */}
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-xl font-bold text-gray-800">
                      {review.user?.name || "Traveler"}
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                      📍 {review.place}
                    </p>
                  </div>

                  {/* ADMIN DELETE */}
                  {user?.role === "admin" && (
                    <button
                      onClick={() => deleteReview(review._id)}
                      className="bg-red-500 hover:bg-red-600 text-white p-3 rounded-xl transition"
                    >
                      <FaTrash />
                    </button>
                  )}
                </div>

                {/* STARS */}
                <div className="flex items-center gap-1 mt-4 text-yellow-500">
                  {Array(review.rating)
                    .fill()
                    .map((_, i) => (
                      <FaStar key={i} />
                    ))}

                  <span className="ml-2 text-gray-600 text-sm">
                    ({review.rating}/5)
                  </span>
                </div>

                {/* COMMENT */}
                <p className="text-gray-700 mt-5 leading-relaxed">
                  {review.comment}
                </p>

                {/* DATE */}
                <div className="mt-6 text-sm text-gray-400">
                  Posted on {new Date(review.createdAt).toLocaleDateString()}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
