import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import {
  FaSearch,
  FaUmbrellaBeach,
  FaHiking,
  FaUtensils,
  FaLandmark,
  FaGlassCheers,
  FaPlus,
} from "react-icons/fa";
import { useJourney } from "../context/JourneyContext";

export default function Experiences() {
  const API_KEY = import.meta.env.VITE_PEXELS_API_KEY;

  const navigate = useNavigate();

  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [experiences, setExperiences] = useState([]);

  const { addToJourney } = useJourney();

  const categories = [
    { name: "All", icon: FaSearch },
    { name: "Beaches", icon: FaUmbrellaBeach },
    { name: "Adventure", icon: FaHiking },
    { name: "Food", icon: FaUtensils },
    { name: "Culture", icon: FaLandmark },
    { name: "Nightlife", icon: FaGlassCheers },
  ];

  const handleAddToJourney = (item) => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first to save experiences to your Journey ✈️");
      navigate("/login");
      return;
    }

    addToJourney(item);

    alert("Added to Journey successfully 🎉");
  };

  // PEXELS IMAGE
  const fetchImage = async (query) => {
    try {
      const res = await fetch(
        `https://api.pexels.com/v1/search?query=${query}&per_page=1`,
        {
          headers: {
            Authorization: API_KEY,
          },
        }
      );

      const data = await res.json();

      return (
        data?.photos?.[0]?.src?.medium ||
        "https://via.placeholder.com/500"
      );
    } catch (err) {
      console.log("Pexels error:", err);

      return "https://via.placeholder.com/500";
    }
  };

  // AI + PEXELS LOAD
  const loadData = async () => {
    try {
      setLoading(true);

      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/experience-ai`,
        {
          prompt:
            prompt ||
            "Travel experiences in India including beaches, food, culture and adventure",
        }
      );

      const aiExperiences =
        res.data.data.experiences || [];

      const updated = await Promise.all(
        aiExperiences.map(async (item, index) => {
          const img = await fetchImage(
            item.title
          );

          return {
            id: index + 1,
            title: item.title,
            category: item.category,
            location: item.location || "India",
            rating: (
              Math.random() * (5 - 4) +
              4
            ).toFixed(1),
            desc: item.description,
            img,
          };
        })
      );

      setExperiences(updated);

    } catch (err) {
      console.log("AI Error:", err);

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // FILTER LOGIC
  const filtered = experiences.filter((item) => {
    const matchCategory =
      selectedCategory === "All" ||
      item.category === selectedCategory;

    const matchSearch =
      item.title
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      item.location
        .toLowerCase()
        .includes(search.toLowerCase());

    return matchCategory && matchSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-black text-white px-4 py-10">

      {/* HEADER */}

      <div className="max-w-6xl mx-auto text-center mb-10">
        <h1 className="text-4xl font-extrabold">
          🎭 Explore Experiences
        </h1>

        <p className="text-white/60 mt-2">
          Discover amazing activities across India
        </p>

        {/* AI PROMPT */}

        <div className="mt-5 flex justify-center gap-2">

          <input
            value={prompt}
            onChange={(e) =>
              setPrompt(e.target.value)
            }
            placeholder="Adventure in Goa under ₹5000..."
            className="bg-white/10 px-4 py-3 rounded-full outline-none w-full max-w-lg"
          />

          <button
            onClick={loadData}
            className="bg-blue-600 px-6 rounded-full"
          >
            Generate
          </button>

        </div>

        {/* SEARCH */}

        <div className="mt-6 flex justify-center">
          <div className="flex items-center bg-white/10 px-4 py-2 rounded-full w-full max-w-md">
            <FaSearch className="text-white/60" />

            <input
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              placeholder="Search experiences..."
              className="bg-transparent outline-none px-3 w-full text-white"
            />
          </div>
        </div>
      </div>

      {/* CATEGORY */}

      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {categories.map((cat, i) => (
          <button
            key={i}
            onClick={() =>
              setSelectedCategory(cat.name)
            }
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm transition ${
              selectedCategory === cat.name
                ? "bg-blue-600 text-white"
                : "bg-white/10 hover:bg-white/20"
            }`}
          >
            <cat.icon />
            {cat.name}
          </button>
        ))}
      </div>

      {/* LOADER */}

      {loading && (
        <div className="text-center text-xl mb-8">
          Generating AI Experiences...
        </div>
      )}

      {/* CARDS */}

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {filtered.map((item, index) => (

          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: index * 0.05,
            }}
            className="bg-white/10 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:scale-[1.02] transition"
          >

            <img
              src={item.img}
              alt={item.title}
              className="w-full h-48 object-cover"
            />

            <div className="p-4">

              <div className="flex justify-between">

                <h2 className="font-bold text-lg">
                  {item.title}
                </h2>

                <span className="text-yellow-400">
                  ⭐ {item.rating}
                </span>

              </div>

              <p className="text-sm text-white/60">
                {item.location}
              </p>

              <p className="text-sm mt-2 text-white/80">
                {item.desc}
              </p>

              <button
                onClick={() =>
                  handleAddToJourney(item)
                }
                className="mt-4 w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 py-2 rounded-xl"
              >
                <FaPlus />
                Add to Journey
              </button>

            </div>

          </motion.div>

        ))}

      </div>
    </div>
  );
}