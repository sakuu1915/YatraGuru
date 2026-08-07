import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaUserFriends, FaMapMarkerAlt } from "react-icons/fa";

const TravelSearch = () => {
  const [destination, setDestination] = useState("");
  const [budget, setBudget] = useState("");

  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [days, setDays] = useState(0);

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const [guests, setGuests] = useState({
    rooms: 1,
    adults: 2,
    children: 0,
  });

  const [selectedType, setSelectedType] = useState("");

  const types = [
    "Adventure & Sport",
    "Culture & History",
    "Foodie Explorations",
    "Relaxed & Chill",
    "Natural Wonders",
  ];

  /* 📅 AUTO DAYS */
  useEffect(() => {
    if (fromDate && toDate) {
      const start = new Date(fromDate);
      const end = new Date(toDate);

      const diff = Math.ceil((end - start) / (1000 * 60 * 60 * 24));

      setDays(diff > 0 ? diff : 0);
    }
  }, [fromDate, toDate]);

  /* 🚀 SUBMIT */
  const handleSubmit = async () => {
    if (!destination.trim()) return alert("Enter destination");
    if (!fromDate || !toDate) return alert("Select dates");
    if (days <= 0) return alert("Invalid date range");

    const payload = {
      destination,
      days,
      budget: Number(budget) || 0,
      interests: selectedType || "general",
      travelers: guests,
      fromDate,
      toDate,
    };

    console.log("FINAL PAYLOAD:", payload);

    try {
      setLoading(true);

      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/itinerary`,
        payload,
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      navigate("/results", {
        state: {
          itinerary: res.data.itinerary,
          locations: res.data.locations,
        },
      });
    } catch (err) {
      console.log("ERROR:", err.response?.data || err.message);

      alert(err.response?.data?.error || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto bg-white shadow-xl rounded-2xl">
      <input
        placeholder="Destination"
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
        className="border p-3 w-full mb-3"
      />

      <input
        type="date"
        value={fromDate}
        onChange={(e) => setFromDate(e.target.value)}
        className="border p-3 w-full mb-3"
      />

      <input
        type="date"
        value={toDate}
        onChange={(e) => setToDate(e.target.value)}
        className="border p-3 w-full mb-3"
      />

      <input
        type="number"
        placeholder="Budget ₹"
        value={budget}
        onChange={(e) => setBudget(e.target.value)}
        className="border p-3 w-full mb-3"
      />

      <select
        value={selectedType}
        onChange={(e) => setSelectedType(e.target.value)}
        className="border p-3 w-full mb-3"
      >
        <option value="">Select Type</option>
        {types.map((t, i) => (
          <option key={i}>{t}</option>
        ))}
      </select>

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="bg-blue-600 text-white px-6 py-3 rounded-xl w-full"
      >
        {loading ? "Generating..." : "Create Itinerary"}
      </button>

      {days > 0 && <p className="mt-3 text-green-600">{days} Days Trip</p>}
    </div>
  );
};

export default TravelSearch;
