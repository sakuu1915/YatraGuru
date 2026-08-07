import { useEffect, useState } from "react";
import axios from "axios";
import { FaTrash } from "react-icons/fa";

export default function AdminReviews() {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/reviews`
      );

      setReviews(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  const deleteReview = async (id) => {
    try {
      const token =
        localStorage.getItem("token");

      await axios.delete(
        `${import.meta.env.VITE_API_URL}/api/reviews/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Review deleted");

      fetchReviews();

    } catch (err) {
      console.log(err);
      alert("Delete failed");
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl p-6">

      <h2 className="text-2xl font-bold mb-6">
        User Reviews
      </h2>

      <div className="space-y-4">

        {reviews.map((review) => (
          <div
            key={review._id}
            className="border rounded-2xl p-5 flex justify-between items-start hover:shadow-lg transition"
          >
            <div>
              <h3 className="font-bold text-lg">
                {review.name}
              </h3>

              <p className="text-gray-500 text-sm">
                {review.destination}
              </p>

              <p className="mt-3 text-gray-700">
                {review.comment}
              </p>
            </div>

            <button
              onClick={() =>
                deleteReview(review._id)
              }
              className="bg-red-500 hover:bg-red-600 text-white p-3 rounded-xl"
            >
              <FaTrash />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}