import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

import { FaUsers, FaSuitcaseRolling, FaStar, FaArrowUp } from "react-icons/fa";

export default function AdminDashboard() {
  const [users, setUsers] = useState(0);
  const [trips, setTrips] = useState(0);
  const [reviews, setReviews] = useState(0);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const token =
        localStorage.getItem("token") || sessionStorage.getItem("token");

      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      // ✅ FETCH ALL DATA TOGETHER
      const [usersRes, tripsRes, reviewsRes] = await Promise.all([
        // USERS
        axios.get(`${import.meta.env.VITE_API_URL}/api/auth/users`, config),

        // TRIPS
        axios.get(`${import.meta.env.VITE_API_URL}/api/trip/admin/saved`, config),

        // REVIEWS
        axios.get(`${import.meta.env.VITE_API_URL}/api/reviews`),
      ]);

      // ✅ USERS COUNT
      setUsers(usersRes?.data?.length || 0);

      // ✅ TRIPS COUNT
      setTrips(tripsRes?.data?.trips?.length || 0);
      console.log("Dashboard Trips:", tripsRes.data);

      // ✅ REVIEWS COUNT
      setReviews(reviewsRes?.data?.length || 0);
    } catch (err) {
      console.log("Dashboard Error:", err.response?.data || err.message);
    } finally {
      // ✅ IMPORTANT
      setLoading(false);
    }
  };

  // 🎨 CARD DATA
  const cards = [
    {
      title: "Total Users",
      value: users,
      icon: <FaUsers />,
      color: "from-blue-500 to-cyan-500",
      bg: "bg-blue-50",
      text: "text-blue-600",
    },

    {
      title: "Total Trips",
      value: trips,
      icon: <FaSuitcaseRolling />,
      color: "from-indigo-500 to-purple-500",
      bg: "bg-indigo-50",
      text: "text-indigo-600",
    },

    {
      title: "Reviews",
      value: reviews,
      icon: <FaStar />,
      color: "from-pink-500 to-rose-500",
      bg: "bg-pink-50",
      text: "text-pink-600",
    },
  ];

  return (
    <div className="space-y-8">
      {/* HERO */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 rounded-[30px] p-8 shadow-2xl text-white"
      >
        {/* Glow */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>

        <div className="relative z-10">
          <h1 className="text-4xl font-extrabold mb-3">Welcome Admin 👋</h1>

          <p className="text-white/80 text-lg">
            Manage your AI Travel Planner platform with real-time analytics.
          </p>

          <div className="mt-6 flex items-center gap-3 flex-wrap">
            <div className="bg-white/20 px-4 py-2 rounded-full text-sm backdrop-blur-md">
              🚀 Premium Dashboard
            </div>

            <div className="bg-green-400/20 text-green-200 px-4 py-2 rounded-full text-sm flex items-center gap-2">
              <FaArrowUp />
              Platform Growing
            </div>
          </div>
        </div>
      </motion.div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card, index) => (
          <motion.div
            key={index}
            whileHover={{
              scale: 1.04,
              y: -5,
            }}
            transition={{
              type: "spring",
              stiffness: 200,
            }}
            className={`relative overflow-hidden rounded-[28px] p-6 shadow-xl border border-gray-100 ${card.bg}`}
          >
            {/* Glow */}
            <div
              className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${card.color} opacity-10 rounded-full blur-3xl`}
            />

            {/* ICON */}
            <div
              className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${card.color} text-white flex items-center justify-center text-2xl shadow-lg`}
            >
              {card.icon}
            </div>

            {/* CONTENT */}
            <div className="mt-6">
              <p className="text-gray-500 text-sm font-medium">{card.title}</p>

              <h2 className={`text-5xl font-extrabold mt-2 ${card.text}`}>
                {loading ? "..." : card.value}
              </h2>
            </div>

            {/* FOOTER */}
            <div className="mt-6 flex items-center justify-between">
              <span className="text-green-600 text-sm font-medium">
                +12% this month
              </span>

              <span className="text-gray-400 text-sm">Live Data</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* EXTRA SECTION */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-[30px] shadow-xl p-8 border"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              Platform Overview
            </h2>

            <p className="text-gray-500 mt-2">
              Users are actively planning trips, adding reviews and exploring
              destinations.
            </p>
          </div>

          <button
            onClick={() => {
              alert(
                `📊 Platform Analytics

👥 Total Users: ${users}
🧳 Total Trips: ${trips}
⭐ Total Reviews: ${reviews}`,
              );
            }}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-2xl shadow-lg hover:scale-105 transition-all duration-300"
          >
            View Analytics
          </button>
        </div>
      </motion.div>
    </div>
  );
}
