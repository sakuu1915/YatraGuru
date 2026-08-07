import { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { io } from "socket.io-client";
import axios from "axios";
import { motion } from "framer-motion";

export default function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [trips, setTrips] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [imageCache, setImageCache] = useState({});

  const token =
    localStorage.getItem("token") || sessionStorage.getItem("token");

  const PEXELS_KEY = import.meta.env.VITE_PEXELS_API_KEY;

  /* 👤 USER */
  useEffect(() => {
    const localUser = localStorage.getItem("user");
    if (localUser) setUser(JSON.parse(localUser));
  }, []);

  const isLoggedIn = !!token;

  /* 📦 FETCH TRIPS */
  const fetchTrips = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/trip/all`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTrips(res.data.trips || []);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (token) fetchTrips();
  }, [token]);

  /* ❤️ FAVORITES */
  useEffect(() => {
    if (!token) return;

    axios
      .get(`${import.meta.env.VITE_API_URL}/api/favorites`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setFavorites(res.data))
      .catch(console.log);
  }, [token]);

  /* 🔌 SOCKET */
  useEffect(() => {
    const socket = io(`${import.meta.env.VITE_API_URL}`);
    return () => socket.disconnect();
  }, []);

  /* 🚪 LOGOUT */
  const handleLogout = () => {
    localStorage.clear();
    sessionStorage.clear();
    navigate("/login");
  };

  /* 🗑 DELETE TRIP */
  const deleteTrip = async (id) => {
  const confirmDelete = window.confirm(
    "⚠ Are you sure you want to delete this trip?"
  );

  if (!confirmDelete) return;

  try {
    await axios.delete(`${import.meta.env.VITE_API_URL}/api/trip/${id}`);

    alert("🗑 Trip deleted successfully!");
    fetchTrips(); // refresh
  } catch (err) {
    console.log(err);
    alert("❌ Failed to delete trip");
  }
};

  /* ✏ EDIT */
  const editTrip = (trip) => {
  const confirmEdit = window.confirm(
    "✏ Do you want to edit this trip?"
  );

  if (!confirmEdit) return;

  const firstPlace =
    Object.values(trip.itinerary || {})[0]?.places?.[0];

  navigate("/planner", {
    state: {
      destination: firstPlace,
      editData: trip,
    },
  });
};

  /* 🌍 IMAGE (PIXELS API FIXED) */
  const getImage = async (query) => {
    if (!query) return "";

    if (imageCache[query]) return imageCache[query];

    try {
      const res = await axios.get(
        "https://api.pexels.com/v1/search",
        {
          params: { query, per_page: 1 },
          headers: {
            Authorization: PEXELS_KEY,
          },
        }
      );

      const url = res.data.photos?.[0]?.src?.large;

      if (url) {
        setImageCache((prev) => ({ ...prev, [query]: url }));
      }

      return url;
    } catch {
      return "https://images.unsplash.com/photo-1501785888041-af3ef285b470";
    }
  };

  /* 📊 TOTAL DAYS */
  const totalDays = trips.reduce(
    (acc, t) => acc + Object.keys(t.itinerary || {}).length,
    0
  );

  /* 🤖 AI SUGGESTIONS */
  const suggestions = useMemo(() => {
    if (trips.length === 0) return [];

    const places = trips
      .map((t) => Object.values(t.itinerary || {})[0]?.places?.[0])
      .filter(Boolean);

    const unique = [...new Set(places)];

    return unique.slice(0, 4).map((p) => ({
      title: `Explore ${p}`,
      place: p,
    }));
  }, [trips]);

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-100">

      {/* SIDEBAR */}
      <div className="hidden md:block w-64 bg-white p-6 border-r">
        <h2 className="text-2xl font-bold text-blue-600 mb-6">
          ✈️ Travel AI
        </h2>

        <p className="p-2 bg-blue-100 rounded">Dashboard</p>
        <p className="p-2">Trips</p>
        <p className="p-2">Favorites</p>
      </div>

      {/* MAIN */}
      <div className="flex-1 p-4">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-xl md:text-3xl font-bold">
              Welcome {user?.name || "Traveler"} 👋
            </h1>
            <p className="text-gray-500">AI Travel Dashboard</p>
          </div>

          <button
            onClick={handleLogout}
            className="bg-red-100 text-red-500 px-4 py-2 rounded"
          >
            Logout
          </button>
        </div>

        {/* LOGIN WARNING */}
        {!isLoggedIn && (
          <div className="bg-yellow-100 text-yellow-700 p-3 rounded mb-4">
            ⚠ You are not logged in. You cannot save favorites or trips.
          </div>
        )}

        {/* AI SUGGESTIONS */}
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          {suggestions.map((s, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              onClick={() =>
                navigate("/planner", {
                  state: { destination: s.place },
                })
              }
              className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-4 rounded-xl"
            >
              {s.title}
            </motion.div>
          ))}
        </div>

        {/* TRIPS */}
        <div className="grid md:grid-cols-3 gap-4">
          {trips.map((trip) => {
            const first = Object.values(trip.itinerary || {})[0];
            const place = trip.destination || first?.places?.[0] || "Travel";

            const image =
              imageCache[place] ||
              "https://images.unsplash.com/photo-1501785888041-af3ef285b470";

            useEffect(() => {
              getImage(place);
            }, [place]);

            return (
              <div
                key={trip._id}
                className="relative rounded-xl overflow-hidden shadow"
              >
                <img src={image} className="h-40 w-full object-cover" />

                <div className="absolute bottom-2 left-2 text-white">
                  <h3 className="font-bold">{place}</h3>
                </div>

                <div className="absolute top-2 right-2 flex gap-2">
                  <button
                    onClick={() => editTrip(trip)}
                    className="bg-white px-2 text-xs rounded"
                  >
                    ✏
                  </button>

                  <button
                    onClick={() => deleteTrip(trip._id)}
                    className="bg-red-500 text-white px-2 text-xs rounded"
                  >
                    🗑
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}