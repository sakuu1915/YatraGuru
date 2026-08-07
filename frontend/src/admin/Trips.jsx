import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

export default function Trips() {
  const [trips, setTrips] = useState([]);

  useEffect(() => {
    fetchTrips();
  }, []);

  const fetchTrips = async () => {
  try {
    const token =
      localStorage.getItem("token") ||
      sessionStorage.getItem("token");

    const res = await axios.get(
      `${import.meta.env.VITE_API_URL}/api/trip/admin/saved`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setTrips(res.data.trips || []);
    
  } catch (err) {
    console.log(
      err.response?.data || err.message
    );
  }
};

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        ✈️ User Trips
      </h1>

      {trips.length === 0 ? (
        <div className="bg-white p-6 rounded-2xl shadow">
          No Trips Found
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-5">
          {trips.map((trip) => {
             console.log("Trip:", trip);
  console.log("User:", trip.user);
            const firstPlace =
              Object.values(trip.itinerary || {})[0]
                ?.places?.[0] || "Trip";

            return (
              <motion.div
                key={trip._id}
                whileHover={{ scale: 1.03 }}
                className="bg-white rounded-2xl p-5 shadow"
              >
                <h2 className="font-bold text-xl text-blue-600">
                  {firstPlace}
                </h2>

                <p className="text-gray-500 mt-2">
                  Days:
                  {" "}
                  {Object.keys(trip.itinerary || {}).length}
                </p>

                <p className="text-sm text-gray-400 mt-3">
                  User: {trip.user?.name}
                </p>
                <p className="text-sm text-gray-400 mt-3">
                  Email: {trip.user?.email}
                </p>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}