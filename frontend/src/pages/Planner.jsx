import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaUsers,
  FaWallet,
  FaHeart,
  FaPlane,
  FaHotel,
  FaMagic,
} from "react-icons/fa";

const Planner = () => {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    destination: "",
    startDate: "",
    endDate: "",
    budget: "",
    adults: 1,
    children: 0,
    travelStyle: "Family",
    hotelType: "3 Star",
    transport: "Flight",
    interests: [],
  });

  const interestsList = [
    "Beaches",
    "Mountains",
    "Adventure",
    "Food",
    "Shopping",
    "Nature",
    "Nightlife",
    "Historical",
    "Wildlife",
    "Spiritual",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setErrors({
      ...errors,
      [name]: "",
    });
  };

  const toggleInterest = (interest) => {
    let updatedInterests = [];

    if (formData.interests.includes(interest)) {
      updatedInterests = formData.interests.filter((i) => i !== interest);
    } else {
      updatedInterests = [...formData.interests, interest];
    }

    setFormData({
      ...formData,
      interests: updatedInterests,
    });

    setErrors({
      ...errors,
      interests: "",
    });
  };

  const validateForm = () => {
    let newErrors = {};

    if (!formData.destination.trim()) {
      newErrors.destination = "Destination is required";
    }

    if (!formData.budget) {
      newErrors.budget = "Budget is required";
    } else if (Number(formData.budget) <= 0) {
      newErrors.budget = "Budget must be greater than 0";
    }

    if (!formData.startDate) {
      newErrors.startDate = "Start Date is required";
    }

    if (!formData.endDate) {
      newErrors.endDate = "End Date is required";
    }

    if (
      formData.startDate &&
      formData.endDate &&
      new Date(formData.endDate) < new Date(formData.startDate)
    ) {
      newErrors.endDate = "End Date must be after Start Date";
    }

    if (Number(formData.adults) < 1) {
      newErrors.adults = "At least 1 adult is required";
    }

    if (Number(formData.children) < 0) {
      newErrors.children = "Children cannot be negative";
    }

    if (formData.interests.length === 0) {
      newErrors.interests = "Please select at least one interest";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const generateTrip = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/generate-trip`,
        formData,
      );

      console.log(res.data);

      let parsedItinerary = {};

      if (res.data.itinerary?.raw) {
        parsedItinerary = JSON.parse(res.data.itinerary.raw);
      } else {
        parsedItinerary = res.data.itinerary;
      }

      localStorage.setItem("budget", formData.budget);

      navigate("/results", {
        state: {
          itinerary: parsedItinerary,
          locations: res.data.locations,
        },
      });
    } catch (err) {
      console.log(err);
      alert("Failed to generate trip");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 p-4 sm:p-8">
      <div className="max-w-5xl mx-auto">
        {/* FORM */}

        <div className="bg-white/80 backdrop-blur-xl rounded-[40px] shadow-2xl p-6 sm:p-10 mt-8 border border-white/40">
          {/* DESTINATION */}

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="font-semibold text-gray-700 flex items-center gap-2 mb-3">
                <FaMapMarkerAlt />
                Destination
              </label>

              <input
                type="text"
                name="destination"
                placeholder="Goa"
                value={formData.destination}
                onChange={handleChange}
                className={`w-full border-2 rounded-2xl p-4 outline-none ${
                  errors.destination
                    ? "border-red-500"
                    : "border-gray-200 focus:border-indigo-500"
                }`}
              />

              {errors.destination && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.destination}
                </p>
              )}
            </div>

            <div>
              <label className="font-semibold text-gray-700 flex items-center gap-2 mb-3">
                <FaWallet />
                Budget
              </label>

              <input
                type="number"
                name="budget"
                placeholder="20000"
                value={formData.budget}
                onChange={handleChange}
                className={`w-full border-2 rounded-2xl p-4 outline-none ${
                  errors.budget
                    ? "border-red-500"
                    : "border-gray-200 focus:border-indigo-500"
                }`}
              />

              {errors.budget && (
                <p className="text-red-500 text-sm mt-1">{errors.budget}</p>
              )}
            </div>
          </div>

          {/* DATES */}

          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div>
              <label className="font-semibold text-gray-700 flex items-center gap-2 mb-3">
                <FaCalendarAlt />
                Start Date
              </label>

              <input
                type="date"
                name="startDate"
                min={new Date().toISOString().split("T")[0]}
                value={formData.startDate}
                onChange={handleChange}
                className={`w-full border-2 rounded-2xl p-4 outline-none ${
                  errors.startDate
                    ? "border-red-500"
                    : "border-gray-200 focus:border-indigo-500"
                }`}
              />

              {errors.startDate && (
                <p className="text-red-500 text-sm mt-1">{errors.startDate}</p>
              )}
            </div>

            <div>
              <label className="font-semibold text-gray-700 flex items-center gap-2 mb-3">
                <FaCalendarAlt />
                End Date
              </label>

              <input
                type="date"
                name="endDate"
                min={
                  formData.startDate || new Date().toISOString().split("T")[0]
                }
                value={formData.endDate}
                onChange={handleChange}
                className={`w-full border-2 rounded-2xl p-4 outline-none ${
                  errors.endDate
                    ? "border-red-500"
                    : "border-gray-200 focus:border-indigo-500"
                }`}
              />

              {errors.endDate && (
                <p className="text-red-500 text-sm mt-1">{errors.endDate}</p>
              )}
            </div>
          </div>

          {/* TRAVELERS */}

          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div>
              <label className="font-semibold text-gray-700 flex items-center gap-2 mb-3">
                <FaUsers />
                Adults
              </label>

              <input
                type="number"
                name="adults"
                min="1"
                value={formData.adults}
                onChange={handleChange}
                className={`w-full border-2 rounded-2xl p-4 outline-none ${
                  errors.adults
                    ? "border-red-500"
                    : "border-gray-200 focus:border-indigo-500"
                }`}
              />

              {errors.adults && (
                <p className="text-red-500 text-sm mt-1">{errors.adults}</p>
              )}
            </div>

            <div>
              <label className="font-semibold text-gray-700 flex items-center gap-2 mb-3">
                <FaUsers />
                Children
              </label>

              <input
                type="number"
                name="children"
                min="0"
                value={formData.children}
                onChange={handleChange}
                className={`w-full border-2 rounded-2xl p-4 outline-none ${
                  errors.children
                    ? "border-red-500"
                    : "border-gray-200 focus:border-indigo-500"
                }`}
              />

              {errors.children && (
                <p className="text-red-500 text-sm mt-1">{errors.children}</p>
              )}
            </div>
          </div>

          {/* STYLE */}

          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div>
              <label className="font-semibold text-gray-700 flex items-center gap-2 mb-3">
                <FaHeart />
                Travel Style
              </label>

              <select
                name="travelStyle"
                value={formData.travelStyle}
                onChange={handleChange}
                className="w-full border-2 border-gray-200 rounded-2xl p-4 outline-none focus:border-indigo-500"
              >
                <option>Family</option>
                <option>Couple</option>
                <option>Friends</option>
                <option>Luxury</option>
                <option>Adventure</option>
                <option>Solo</option>
              </select>
            </div>

            <div>
              <label className="font-semibold text-gray-700 flex items-center gap-2 mb-3">
                <FaHotel />
                Hotel Type
              </label>

              <select
                name="hotelType"
                value={formData.hotelType}
                onChange={handleChange}
                className="w-full border-2 border-gray-200 rounded-2xl p-4 outline-none focus:border-indigo-500"
              >
                <option>Budget Hotel</option>
                <option>3 Star</option>
                <option>4 Star</option>
                <option>5 Star</option>
                <option>Resort</option>
                <option>Villa</option>
              </select>
            </div>
          </div>

          {/* TRANSPORT */}

          <div className="mt-6">
            <label className="font-semibold text-gray-700 flex items-center gap-2 mb-3">
              <FaPlane />
              Transport
            </label>

            <select
              name="transport"
              value={formData.transport}
              onChange={handleChange}
              className="w-full border-2 border-gray-200 rounded-2xl p-4 outline-none focus:border-indigo-500"
            >
              <option>Flight</option>
              <option>Train</option>
              <option>Bus</option>
              <option>Car</option>
            </select>
          </div>

          {/* INTERESTS */}

          <div className="mt-8">
            <label className="font-semibold text-gray-700 mb-4 block">
              Interests
            </label>

            <div className="flex flex-wrap gap-4">
              {interestsList.map((interest) => (
                <button
                  key={interest}
                  type="button"
                  onClick={() => toggleInterest(interest)}
                  className={`px-5 py-3 rounded-2xl font-semibold transition ${
                    formData.interests.includes(interest)
                      ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg"
                      : "bg-gray-100 text-gray-700 hover:bg-indigo-100"
                  }`}
                >
                  {errors.interests && (
                    <p className="text-red-500 text-sm mt-3">
                      {errors.interests}
                    </p>
                  )}
                  {interest}
                </button>
              ))}
            </div>
          </div>

          {/* BUTTON */}

          <button
            onClick={generateTrip}
            disabled={loading}
            className="w-full mt-10 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white py-5 rounded-3xl text-xl font-bold shadow-2xl hover:scale-[1.01] transition"
          >
            {loading ? "Generating AI Trip..." : "✨ Generate AI Trip"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Planner;
