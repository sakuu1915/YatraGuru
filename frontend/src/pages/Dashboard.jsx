import { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { io } from "socket.io-client";
import axios from "axios";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

import {
  FaHome,
  FaHeart,
  FaSuitcaseRolling,
  FaTrash,
  FaEdit,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaLightbulb,
  FaSignOutAlt,
  FaPlaneDeparture,
  FaStar, 
} from "react-icons/fa";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [trips, setTrips] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [selectedPlace, setSelectedPlace] = useState("");
  const [placeInfo, setPlaceInfo] = useState(null);
  const [imageCache, setImageCache] = useState({});
  const [activeTab, setActiveTab] = useState("dashboard");
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("darkMode") === "true",
  );

  const token =
    localStorage.getItem("token") || sessionStorage.getItem("token");

  const PEXELS_KEY = import.meta.env.VITE_PEXELS_API_KEY;

  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);

    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  /* ================= USER ================= */

  useEffect(() => {
    const u = localStorage.getItem("user");

    if (u) {
      setUser(JSON.parse(u));
    }
  }, []);

  /* ================= SOCKET ================= */

  useEffect(() => {
    const socket = io(`${import.meta.env.VITE_API_URL}`);

    return () => socket.disconnect();
  }, []);

  /* ================= FETCH TRIPS ================= */

  const fetchTrips = async () => {
    try {
      setLoading(true);

      const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/trip/all`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setTrips(res.data.trips || []);
    } catch (err) {
      console.log(err);
      toast.error("Failed to load trips");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchTrips();
    }
  }, [token]);

  /* ================= FAVORITES ================= */

  useEffect(() => {
    if (!token) return;

    axios
      .get(`${import.meta.env.VITE_API_URL}/api/favorites`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        setFavorites(res.data || []);
      })
      .catch(console.log);
  }, [token]);


  const getPlaceDetails = async (place) => {
  try {
    setSelectedPlace(place);

    const res = await axios.get(
      `${import.meta.env.VITE_API_URL}/api/destination-info/${encodeURIComponent(place)}`
    );

    setPlaceInfo(res.data.data);
  } catch (err) {
    console.log(err);
    toast.error("Failed to load destination info");
  }
};
  /* ================= Reviews ================= */
  useEffect(() => {
  if (!token) return;

  axios
    .get(`${import.meta.env.VITE_API_URL}/api/reviews/myreviews`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then((res) => {
      setReviews(res.data || []);
    })
    .catch(console.log);
}, [token]);

  /* ================= LOGOUT ================= */

  const handleLogout = () => {
    localStorage.clear();
    sessionStorage.clear();

    toast.success("Logout Successful");

    setTimeout(() => {
      navigate("/login");
    }, 1000);
  };

  /* ================= DELETE ================= */

  const deleteTrip = async (id) => {
    const result = await Swal.fire({
      title: "Delete Trip?",
      text: "This action cannot be undone",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
    });

    if (!result.isConfirmed) return;

    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/api/trip/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success("Trip deleted successfully");
      fetchTrips();
    } catch (err) {
      console.log(err);
      toast.error("Delete failed");
    }
  };

  const removeFavorite = async (id) => {
    const result = await Swal.fire({
      title: "Remove from Favorites?",
      text: "Do you really want to remove this place from favorites?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, delete it!",
    });

    if (!result.isConfirmed) return;

    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/api/favorites/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success("Removed from favorites");

      setFavorites((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      console.log(err);
      toast.error("Failed to remove favorite");
    }
  };

  /* ================= EDIT ================= */

  const editTrip = async (trip) => {
    const result = await Swal.fire({
      title: "Edit Trip?",
      icon: "question",
      showCancelButton: true,
    });

    if (!result.isConfirmed) return;

    const firstPlace = Object.values(trip.itinerary || {})[0]?.places?.[0];

    navigate("/planner", {
      state: {
        destination: firstPlace,
        editData: trip,
      },
    });
  };

  /* ================= FETCH IMAGE ================= */

  const fetchImage = async (query) => {
    if (!query || imageCache[query]) return;

    try {
      const res = await axios.get("https://api.pexels.com/v1/search", {
        params: {
          query,
          per_page: 1,
        },
        headers: {
          Authorization: PEXELS_KEY,
        },
      });

      const url = res.data.photos?.[0]?.src?.large;

      setImageCache((prev) => ({
        ...prev,
        [query]: url,
      }));
    } catch {
      setImageCache((prev) => ({
        ...prev,
        [query]: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
      }));
    }
  };

  /* ================= PRELOAD IMAGES ================= */

  useEffect(() => {
    trips.forEach((trip) => {
      const place = Object.values(trip.itinerary || {})[0]?.places?.[0];

      if (place) {
        fetchImage(place);
      }
    });
  }, [trips]);

  /* ================= TOTAL DAYS ================= */

  const totalDays = trips.reduce(
    (acc, trip) => acc + Object.keys(trip.itinerary || {}).length,
    0,
  );

  /* ================= AI SUGGESTIONS ================= */

  const suggestions = useMemo(() => {
    if (!trips.length) return [];

    const places = trips
      .map((trip) => Object.values(trip.itinerary || {})[0]?.places?.[0])
      .filter(Boolean);

    const uniquePlaces = [...new Set(places)];

    return uniquePlaces.slice(0, 4).map((p) => ({
      title: `Explore ${p} Again`,
      place: p,
    }));
  }, [trips]);

  const filteredTrips = [...trips]
    .filter((trip) => {
      const title = Object.values(trip.itinerary || {})[0]?.places?.[0] || "";

      return title.toLowerCase().includes(search.toLowerCase());
    })
    .sort((a, b) => {
      const titleA = Object.values(a.itinerary || {})[0]?.places?.[0] || "";

      const titleB = Object.values(b.itinerary || {})[0]?.places?.[0] || "";

      if (sortBy === "az") return titleA.localeCompare(titleB);

      if (sortBy === "za") return titleB.localeCompare(titleA);

      return 0;
    });
  /* ================= RENDER CONTENT ================= */

  const renderContent = () => {
    /* ================= TRIPS ================= */

    if (activeTab === "trips") {
      return trips.length === 0 ? (
        <div className="bg-white/70 backdrop-blur-xl rounded-[30px] p-10 shadow-xl text-center border border-white/30">
          <h2 className="text-3xl font-bold text-gray-700">No Trips Saved</h2>

          <p className="text-gray-500 mt-3">
            Start planning your dream destination ✈️
          </p>
        </div>
      ) : (
        <>
          {/* SEARCH + SORT */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <input
              type="text"
              placeholder="🔍 Search destination..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 p-3 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="p-3 rounded-2xl border border-gray-300"
            >
              <option value="newest">Newest</option>
              <option value="az">A-Z</option>
              <option value="za">Z-A</option>
            </select>
          </div>

          {/* TRIPS GRID */}
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-7">
            {filteredTrips.map((trip) => {
              const title =
                Object.values(trip.itinerary || {})[0]?.places?.[0] || "Trip";

              const img =
                imageCache[title] ||
                "https://images.unsplash.com/photo-1501785888041-af3ef285b470";

              const days = Object.keys(trip.itinerary || {}).length;

              return (
                <motion.div
                  key={trip._id}
                  whileHover={{
                    y: -8,
                    scale: 1.02,
                  }}
                  transition={{ duration: 0.3 }}
                  className="relative overflow-hidden rounded-[32px] shadow-2xl group"
                >
                  <img
                    src={img}
                    alt={title}
                    className="h-80 w-full object-cover group-hover:scale-110 transition duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />

                  {/* ACTIONS */}
                  <div className="absolute top-4 right-4 flex gap-3 z-20">
                    <button
                      onClick={() => editTrip(trip)}
                      className="bg-white/20 backdrop-blur-lg p-3 rounded-full hover:bg-blue-500 transition"
                    >
                      <FaEdit className="text-white text-sm" />
                    </button>

                    <button
                      onClick={() => deleteTrip(trip._id)}
                      className="bg-white/20 backdrop-blur-lg p-3 rounded-full hover:bg-red-500 transition"
                    >
                      <FaTrash className="text-white text-sm" />
                    </button>
                  </div>

                  {/* CONTENT */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white z-10">
                    <div className="flex items-center gap-2 mb-3">
                      <FaMapMarkerAlt className="text-pink-400" />
                      <h2 className="text-2xl font-bold">{title}</h2>
                    </div>

                    <div className="flex items-center gap-2 text-gray-200">
                      <FaCalendarAlt />
                      <p>{days} Days Journey</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </>
      );
    }

    /* ================= FAVORITES ================= */

    if (activeTab === "favorites") {
      return favorites.length === 0 ? (
  <div className="bg-white rounded-[30px] p-10 shadow-xl text-center">
    <h2 className="text-3xl font-bold text-gray-700">
      No Favorites Yet ❤️
    </h2>
  </div>
) : (
  <>
    {/* FAVORITES GRID */}
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {favorites.map((fav) => (
        <motion.div
          key={fav._id}
          onClick={() => getPlaceDetails(fav.place)}
          className="cursor-pointer relative bg-gradient-to-r from-pink-500 via-rose-500 to-red-500 text-white p-7 rounded-[28px] shadow-2xl"
        >
          <FaHeart className="text-3xl mb-4" />

          <h2 className="text-2xl font-bold">
            {fav.place}
          </h2>

          <button
            onClick={(e) => {
              e.stopPropagation(); // Prevent card click
              removeFavorite(fav._id);
            }}
            className="absolute top-4 right-4 bg-white/20 hover:bg-red-600 p-2 rounded-full transition"
          >
            <FaTrash />
          </button>
        </motion.div>
      ))}
    </div>

    {/* PLACE DETAILS */}
    {placeInfo && (
  <div className="mt-10 bg-white rounded-3xl p-8 shadow-xl">
    <img
      src={`https://source.unsplash.com/1200x600/?${selectedPlace}`}
      alt={selectedPlace}
      className="w-full h-80 object-cover rounded-3xl"
    />

    <h2 className="text-4xl font-bold mt-5">
      {selectedPlace}
    </h2>

    <div className="mt-6">
      <h3 className="text-xl font-bold mb-3">
        Description
      </h3>

      <ul className="list-disc pl-6">
        {placeInfo.description?.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>

    <div className="mt-6">
      <h3 className="text-xl font-bold mb-3">
        Famous Places
      </h3>

      <ul className="list-disc pl-6">
        {placeInfo.places?.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>

    <div className="mt-6">
      <h3 className="text-xl font-bold mb-3">
        Famous Food
      </h3>

      <ul className="list-disc pl-6">
        {placeInfo.food?.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>

    <div className="mt-6">
      <h3 className="text-xl font-bold mb-3">
        Travel Tips
      </h3>

      <ul className="list-disc pl-6">
        {placeInfo.tips?.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>

    <div className="mt-6 grid md:grid-cols-2 gap-4">
      <div className="bg-blue-50 p-4 rounded-xl">
        <strong>Rating:</strong> {placeInfo.rating}
      </div>

      <div className="bg-green-50 p-4 rounded-xl">
        <strong>Ideal Days:</strong>{" "}
        {placeInfo.idealDays?.join(", ")}
      </div>
    </div>

    <button
      onClick={() =>
        navigate("/planner", {
          state: {
            destination: selectedPlace,
          },
        })
      }
      className="mt-8 px-6 py-3 bg-blue-600 text-white rounded-xl"
    >
      Plan Trip Again ✈️
    </button>
  </div>
)}
  </>
);
    }

    /* ================= REVIEWS ================= */

if (activeTab === "reviews") {
  return reviews.length === 0 ? (
    <div className="bg-white rounded-[30px] p-10 shadow-xl text-center">
      <h2 className="text-3xl font-bold text-gray-700">
        No Reviews Yet ⭐
      </h2>

      <p className="text-gray-500 mt-2">
        Share your travel experience with others.
      </p>
    </div>
  ) : (
    <div className="grid md:grid-cols-2 gap-6">
      {reviews.map((review) => (
        <motion.div
          key={review._id}
          whileHover={{
            scale: 1.03,
            y: -4,
          }}
          className="bg-white rounded-[28px] p-6 shadow-xl border"
        >
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xl font-bold">
              {review.destination}
            </h2>

            <div className="flex items-center gap-1 text-yellow-500">
              ⭐ {review.rating}/5
            </div>
          </div>

          <p className="text-gray-600">
            {review.comment}
          </p>

          <p className="text-sm text-gray-400 mt-4">
            {new Date(review.createdAt).toLocaleDateString()}
          </p>
        </motion.div>
      ))}
    </div>
  );
}

    /* ================= DASHBOARD ================= */

    return (
      <div className="space-y-10">
        {/* HERO SECTION */}
        <div className="relative overflow-hidden rounded-[40px] bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 p-5 sm:p-7 shadow-2xl text-white">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 blur-3xl rounded-full"></div>

          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-5">
              <div className="bg-white/20 p-4 rounded-2xl backdrop-blur-md">
                <FaPlaneDeparture className="text-3xl" />
              </div>

              <div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
                  Welcome {user?.name || "Traveler"} 👋
                </h1>

                <p className="text-white/80 mt-2 text-sm sm:text-lg">
                  Manage your smart AI travel experience
                </p>
              </div>
            </div>

            {/* STATS */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-5 mt-10">
              <div className="bg-white/15 backdrop-blur-xl border border-white/20 rounded-3xl p-6">
                <p className="text-white/70 text-sm">Total Trips</p>

                <h2 className="text-4xl font-bold mt-2">{trips.length}</h2>
              </div>

              <div className="bg-white/15 backdrop-blur-xl border border-white/20 rounded-3xl p-6">
                <p className="text-white/70 text-sm">Favorites</p>

                <h2 className="text-4xl font-bold mt-2">{favorites.length}</h2>
              </div>

              <div className="bg-white/15 backdrop-blur-xl border border-white/20 rounded-3xl p-6">
                <p className="text-white/70 text-sm">Travel Days</p>

                <h2 className="text-4xl font-bold mt-2">{totalDays}</h2>
              </div>

              <div className="bg-white/15 backdrop-blur-xl border border-white/20 rounded-3xl p-6">
                <p className="text-white/70 text-sm">Reviews</p>

                <h2 className="text-4xl font-bold mt-2">
                 {reviews.length}
                </h2>
              </div>
            </div>
            {/* TRAVEL ANALYTICS */}
            <div className="bg-white rounded-3xl p-6 shadow-xl mt-8">
              <h2 className="text-2xl font-bold mb-4">Travel Analytics</h2>

              <ResponsiveContainer width="100%" height={300}>
                <BarChart
                  data={[
                    {
                      name: "Trips",
                      value: trips.length,
                    },
                    {
                      name: "Favorites",
                      value: favorites.length,
                    },
                    {
                      name: "Days",
                      value: totalDays,
                    },
                    {
                      name: "Reviews",
                      value: reviews.length,
                    }
                  ]}
                >
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#4f46e5" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-xl">
  <h2 className="text-2xl font-bold mb-4">
    Recent Trips
  </h2>

  <div className="space-y-3">
    {trips.slice(0, 3).map((trip) => {
      const title =
        Object.values(trip.itinerary || {})[0]?.places?.[0];

      return (
        <div
          key={trip._id}
          className="flex justify-between border-b pb-2"
        >
          <span>{title}</span>

          <span>
            {Object.keys(trip.itinerary || {}).length} Days
          </span>
        </div>
      );
    })}
  </div>
</div>

<div className="bg-white rounded-3xl p-6 shadow-xl">
  <h2 className="text-2xl font-bold mb-4">
    Achievements
  </h2>

  <div className="flex flex-wrap gap-3">
    {trips.length >= 1 && (
      <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full">
        🏆 First Journey
      </span>
    )}

    {trips.length >= 5 && (
      <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full">
        🌍 Explorer
      </span>
    )}

    {favorites.length >= 5 && (
      <span className="bg-pink-100 text-pink-700 px-4 py-2 rounded-full">
        ❤️ Collector
      </span>
    )}
  </div>
</div>

        {/* AI SUGGESTIONS */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <FaLightbulb className="text-yellow-500 text-3xl" />

            <h2 className="text-3xl font-bold text-gray-800">AI Suggestions</h2>
          </div>

          {suggestions.length === 0 ? (
            <div className="bg-white rounded-[30px] p-10 shadow-xl text-center">
              <p className="text-gray-500 text-lg">
                Save trips to unlock AI travel suggestions ✨
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {suggestions.map((s, i) => (
                <motion.div
                  key={i}
                  whileHover={{
                    scale: 1.03,
                    y: -5,
                  }}
                  onClick={() =>
                    navigate("/planner", {
                      state: {
                        destination: s.place,
                      },
                    })
                  }
                  className="cursor-pointer rounded-[30px] overflow-hidden bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-7 shadow-2xl text-white"
                >
                  <h2 className="text-3xl font-bold">{s.title}</h2>

                  <p className="mt-3 text-white/80 text-lg">
                    Plan your next adventure to {s.place}
                  </p>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  /* ================= MAIN RETURN ================= */

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100">
      {/* MAIN WRAPPER */}
      <div className="flex flex-col lg:flex-row">
        {/* ================= SIDEBAR ================= */}
        <aside
          className="
    w-full
    lg:w-[270px]

    bg-white/75
    backdrop-blur-2xl

    border-r border-white/40
    shadow-[0_8px_30px_rgb(0,0,0,0.06)]

    lg:sticky
    lg:top-[58px]

    lg:h-[calc(100vh-58px)]
    lg:overflow-y-auto

    mt-[58px]
    lg:mt-[58px]

    flex-shrink-0
    z-30
  "
        >
          <div className="p-4 lg:p-6">
            {/* LOGO */}
            <div className="mb-8">
              <h1 className="text-2xl lg:text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">
                ✈ YatraGuru
              </h1>

              <p className="text-gray-500 mt-1 text-sm">
                AI Smart Travel Planner
              </p>
            </div>

            {/* MENU */}
            <div className="flex lg:flex-col gap-3 overflow-x-auto lg:overflow-visible scrollbar-hide pb-2">
              {/* DASHBOARD */}
              <button
                onClick={() => setActiveTab("dashboard")}
                className={`flex items-center gap-3 px-5 py-3 rounded-2xl transition-all duration-300 whitespace-nowrap min-w-fit font-medium ${
                  activeTab === "dashboard"
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg"
                    : "bg-gray-50 hover:bg-blue-50 text-gray-700"
                }`}
              >
                <FaHome />
                <span>Dashboard</span>
              </button>

              {/* TRIPS */}
              <button
                onClick={() => setActiveTab("trips")}
                className={`flex items-center gap-3 px-5 py-3 rounded-2xl transition-all duration-300 whitespace-nowrap min-w-fit font-medium ${
                  activeTab === "trips"
                    ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg"
                    : "bg-gray-50 hover:bg-indigo-50 text-gray-700"
                }`}
              >
                <FaSuitcaseRolling />
                <span>Trips</span>
              </button>

              {/* FAVORITES */}
              <button
                onClick={() => setActiveTab("favorites")}
                className={`flex items-center gap-3 px-5 py-3 rounded-2xl transition-all duration-300 whitespace-nowrap min-w-fit font-medium ${
                  activeTab === "favorites"
                    ? "bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg"
                    : "bg-gray-50 hover:bg-pink-50 text-gray-700"
                }`}
              >
                <FaHeart />
                <span>Favorites</span>
              </button>
            </div>
            <button
                onClick={() => setActiveTab("reviews")}
                className={`flex items-center gap-3 px-5 py-3 rounded-2xl transition-all duration-300 whitespace-nowrap min-w-fit font-medium ${
                  activeTab === "reviews"
                    ? "bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg"
                    : "bg-gray-50 hover:bg-pink-50 text-gray-700"
                }`}
              >
                <FaStar />
                <span>Reviews</span>
              </button>
          </div>
        </aside>

        {/* ================= MAIN CONTENT ================= */}
        <main
          className="
          flex-1

          p-4
          sm:p-6
          lg:p-8

          mt-0
lg:mt-[58px]
        "
        >
          {loading ? (
            <div className="flex justify-center items-center h-[75vh]">
              <div className="w-14 h-14 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : (
            <div className="max-w-7xl mx-auto">{renderContent()}</div>
          )}
        </main>
      </div>
    </div>
  );
}
