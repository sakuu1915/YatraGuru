import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import MapView from "../components/MapView";
import { useEffect, useState, useRef } from "react";
import axios from "axios";
import PlaceCard from "../components/PlaceCard";
import HotelSection from "../components/HotelSection";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import VoiceAssistant from "../components/VoiceAssistant";

import {
  FaFilePdf,
  FaMoneyBillWave,
  FaSave,
  FaMicrophone,
  FaRobot,
  FaMapMarkedAlt,
  FaShareAlt,
  FaStar,
  FaHeart,
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
  FaPaperPlane,
} from "react-icons/fa";

const Results = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const [itinerary, setItinerary] = useState(state?.itinerary || null);

  const [locations, setLocations] = useState([]);
  const [hotels, setHotels] = useState([]);
  const [selectedHotel, setSelectedHotel] = useState(null);

  const [shareLink, setShareLink] = useState("");

  const [chatMsg, setChatMsg] = useState("");
  const [loadingAI, setLoadingAI] = useState(false);

  const [chatHistory, setChatHistory] = useState([]);

  const [position, setPosition] = useState({
    x: 20,
    y: 100,
  });

  const [showMobileAI, setShowMobileAI] = useState(false);

  const touchStartX = useRef(0);

  const isDragging = useRef(false);

  const offset = useRef({
    x: 0,
    y: 0,
  });

  const [selectedPlace, setSelectedPlace] = useState(null);

  const [placeDetails, setPlaceDetails] = useState(null);

  const [loadingPlace, setLoadingPlace] = useState(false);

  const [currentImg, setCurrentImg] = useState(0);

  const token =
    localStorage.getItem("token") || sessionStorage.getItem("token");

  if (!itinerary) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <div className="bg-white p-8 rounded-3xl shadow-xl text-center">
          <h1 className="text-2xl font-bold">No itinerary found</h1>

          <button
            onClick={() => navigate("/planner")}
            className="mt-5 bg-blue-600 text-white px-5 py-3 rounded-xl"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  /* DAYS */

  const entries = Object.entries(itinerary).filter(([k]) =>
    k.startsWith("Day"),
  );

  /* COST */

  const userBudget = parseInt(localStorage.getItem("budget")) || 0;

  const totalCost =
    itinerary.total_cost ||
    entries.reduce((sum, [, d]) => sum + (Number(d.cost) || 0), 0);

  /* PDF */

  const downloadPDF = async () => {
    const element = document.getElementById("itinerary");

    const canvas = await html2canvas(element, {
      scale: 2,
    });

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");

    const imgWidth = 210;

    const pageHeight = 295;

    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    let heightLeft = imgHeight;

    let position = 0;

    pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);

    heightLeft -= pageHeight;

    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;

      pdf.addPage();

      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);

      heightLeft -= pageHeight;
    }

    pdf.save("travel-plan.pdf");
  };

  /* GEO */

  /* GEO */

  useEffect(() => {
    const fetchCoords = async () => {
      try {
        console.log("STATE LOCATIONS:", state?.locations);
        console.log("ITINERARY:", itinerary);

        const destination = state?.locations?.[0]?.name;

        if (!destination || !itinerary) return;

        const ignoreWords = [
          "Hotel",
          "Airport",
          "Breakfast",
          "Lunch",
          "Dinner",
          "Check-in",
          "Check-out",
          "Taxi",
          "Cab",
          "Transfer",
          "Travel",
        ];
        let allPlaces = [];

        Object.values(itinerary).forEach((day) => {
          if (day?.places) {
            allPlaces.push(...day.places);
          }
        });

        const filteredPlaces = allPlaces.filter((place) => {
          return !ignoreWords.some((word) =>
            place.toLowerCase().includes(word.toLowerCase()),
          );
        });

        console.log("Filtered Places:", filteredPlaces);

        const results = await Promise.all(
          filteredPlaces.map(async (place) => {
            try {
              const cleanPlace = place
                .replace(/\(.*?\)/g, "")
                .replace(/₹[\d,]+/g, "")
                .replace(/approx/gi, "")
                .trim();

              const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/geocode`, {
                params: {
                  city: `${cleanPlace}, ${destination}`,
                },
              });

              if (!res.data?.lat || !res.data?.lng) return null;

              const lat = Number(res.data.lat);
              const lng = Number(res.data.lng);

              if (Math.abs(lat) < 0.1 || Math.abs(lng) < 0.1) {
                return null;
              }

              return {
                name: cleanPlace,
                lat,
                lng,
              };
            } catch (err) {
              console.log("Geocode Error:", place, err);
              return null;
            }
          }),
        );

        const validLocations = results.filter(Boolean);
        const destinationRes = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/geocode`,
          {
            params: {
              city: destination,
            },
          },
        );

        const destinationLat = destinationRes.data.lat;
        const destinationLng = destinationRes.data.lng;

        const filteredLocations = validLocations.filter((loc) => {
          const distance = Math.sqrt(
            Math.pow(loc.lat - destinationLat, 2) +
              Math.pow(loc.lng - destinationLng, 2),
          );

          return distance < 0.8; // around 80km radius
        });

        console.log("MAP LOCATIONS:", filteredLocations);
        console.log("Destination:", destination);
console.log("Destination Coords:", destinationLat, destinationLng);

filteredLocations.forEach((loc) => {
  console.log(
    "Place:",
    loc.name,
    "Lat:",
    loc.lat,
    "Lng:",
    loc.lng
  );
});

        setLocations(filteredLocations);
      } catch (err) {
        console.log(err);
      }
    };

    fetchCoords();
  }, [itinerary, state]);

  /* HOTELS */

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        if (!locations.length) return;

        const main = locations[0];

        const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/hotels`, {
          params: {
            lat: main.lat,
            lng: main.lng,
            destination: main.name,
          },
        });

        setHotels(res.data.hotels || []);
      } catch (err) {
        console.log("Hotel error:", err);
      }
    };

    fetchHotels();
  }, [locations]);

  /* DRAG AI */

  const handleMouseDown = (e) => {
    isDragging.current = true;

    offset.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    };
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current) return;

    setPosition({
      x: e.clientX - offset.current.x,
      y: e.clientY - offset.current.y,
    });
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);

    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);

      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  /* SHARE */

  useEffect(() => {
    const generateLink = async () => {
      try {
        if (!token) return;

        const res = await axios.post(
          `${import.meta.env.VITE_API_URL}/api/trip/share`,
          { itinerary },
          { headers: { Authorization: `Bearer ${token}` } },
        );

        setShareLink(`${import.meta.env.VITE_API_URL}/share/${res.data.tripId}`);
      } catch (err) {
        console.log("Share link error:", err);
      }
    };

    generateLink();
  }, [itinerary, token]);

  /* AI CHAT */

  const sendChat = async (voiceText) => {
    const msg = voiceText || chatMsg;

    if (!msg) return;

    try {
      setLoadingAI(true);

      setChatHistory((prev) => [
        ...prev,
        {
          role: "user",
          text: msg,
        },
      ]);

      const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/edit-itinerary`, {
        message: msg,
        currentItinerary: itinerary,
      });

      if (res.data?.itinerary) {
        setItinerary(res.data.itinerary);

        setChatHistory((prev) => [
          ...prev,
          {
            role: "ai",
            text: "✅ Itinerary updated successfully!",
          },
        ]);
      }

      setChatMsg("");
    } catch (err) {
      console.log(err);

      setChatHistory((prev) => [
        ...prev,
        {
          role: "ai",
          text: "❌ Failed to update itinerary",
        },
      ]);
    } finally {
      setLoadingAI(false);
    }
  };

  /* OPTIMIZE */

  const optimizeBudget = async () => {
    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/optimize`, {
        itinerary,
        budget: userBudget,
      });

      setItinerary(res.data.itinerary);
    } catch (err) {
      console.log(err);
    }
  };

  /* VOICE */

  const startVoice = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice not supported");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;

      setChatMsg(text);

      sendChat(text);
    };

    recognition.start();
  };

  /* SAVE */

  const saveTrip = async () => {
    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/api/trip/save`,
        {
          itinerary,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      alert("✅ Trip saved successfully!");
    } catch (err) {
      console.log(err);

      alert("❌ Failed to save trip");
    }
  };

  /* PLACE DETAILS */

  const handlePlaceClick = async (place) => {
    const placeName = typeof place === "string" ? place : place.name;

    setSelectedPlace(placeName);

    setCurrentImg(0);

    setLoadingPlace(true);

    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/place-details`, {
        params: {
          place: placeName,
        },
      });

      setPlaceDetails({
        ...res.data,
        images:
          res.data?.images?.length > 0
            ? res.data.images
            : ["https://images.unsplash.com/photo-1501785888041-af3ef285b470"],
      });
    } catch (err) {
      console.log(err);

      setPlaceDetails({
        images: [
          "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
        ],
        description: "Beautiful destination for travelers.",
        rating: "4.5",
      });
    } finally {
      setLoadingPlace(false);
    }
  };

  return (
    <div
      id="itinerary"
      className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 p-3 sm:p-5 lg:p-8"
    >
      {/* HERO */}

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-[35px] bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 p-5 sm:p-8 shadow-2xl text-white"
      >
        <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>

        <div className="relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h1 className="text-2xl sm:text-4xl font-extrabold">
                ✈️ AI Travel Plan
              </h1>

              <p className="mt-2 text-white/80 text-sm sm:text-base">
                Smart AI powered journey planner
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="bg-white/15 backdrop-blur-xl border border-white/20 rounded-2xl p-4">
                <p className="text-sm text-white/70">Days</p>

                <h2 className="text-2xl font-bold">{entries.length}</h2>
              </div>

              <div className="bg-white/15 backdrop-blur-xl border border-white/20 rounded-2xl p-4">
                <p className="text-sm text-white/70">Budget</p>

                <h2 className="text-xl font-bold">₹{totalCost}</h2>
              </div>

              <div className="bg-white/15 backdrop-blur-xl border border-white/20 rounded-2xl p-4 col-span-2 sm:col-span-1">
                <p className="text-sm text-white/70">Hotels</p>

                <h2 className="text-2xl font-bold">{hotels.length}</h2>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ACTIONS */}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        <button
          onClick={downloadPDF}
          className="flex items-center justify-center gap-2 bg-black text-white rounded-2xl py-4 font-semibold shadow-lg hover:scale-105 transition"
        >
          <FaFilePdf />
          PDF
        </button>

        <button
          onClick={optimizeBudget}
          className="flex items-center justify-center gap-2 bg-green-600 text-white rounded-2xl py-4 font-semibold shadow-lg hover:scale-105 transition"
        >
          <FaMoneyBillWave />
          Optimize
        </button>

        <button
          onClick={saveTrip}
          className="flex items-center justify-center gap-2 bg-blue-600 text-white rounded-2xl py-4 font-semibold shadow-lg hover:scale-105 transition"
        >
          <FaSave />
          Save
        </button>

        <button
          onClick={() =>
            window.innerWidth < 1024 ? setShowMobileAI(true) : startVoice()
          }
          className="flex items-center justify-center gap-2 bg-purple-600 text-white rounded-2xl py-4 font-semibold shadow-lg hover:scale-105 transition"
        >
          <FaMicrophone />
          AI
        </button>
      </div>

      {/* MAP */}

      <div className="mt-8">
        <div className="flex items-center gap-3 mb-4">
          <FaMapMarkedAlt className="text-2xl text-blue-600" />

          <h2 className="text-2xl font-bold text-gray-800">Live Travel Map</h2>
        </div>

        <div className="overflow-hidden rounded-[30px] shadow-2xl border border-white/40">
          {locations.length > 0 ? (
            <div className="h-[300px] sm:h-[450px]">
              <MapView
                locations={locations}
                onPlaceClick={handlePlaceClick}
                hotels={hotels}
                selectedHotel={selectedHotel}
                setSelectedHotel={setSelectedHotel}
              />
            </div>
          ) : (
            <div className="bg-white p-10 text-center">Loading map...</div>
          )}
        </div>
      </div>

      {/* ITINERARY */}

      <div className="mt-10 space-y-8">
        {entries.map(([day, data], index) => {
          const locked = !token && index > 0;

          return (
            <motion.div
              key={day}
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.1,
              }}
              className="bg-white/80 backdrop-blur-xl rounded-[35px] p-5 sm:p-7 shadow-2xl border border-white/40 relative overflow-hidden"
            >
              {/* LOCK OVERLAY */}
              {locked && (
                <div className="absolute inset-0 bg-black/70 z-20 flex flex-col items-center justify-center text-white text-center p-5">
                  <h2 className="text-2xl font-bold">🔒 Day Locked</h2>

                  <p className="mt-2">Please login to view this plan</p>

                  <button
                    onClick={() => navigate("/login")}
                    className="mt-4 bg-blue-600 px-5 py-3 rounded-2xl"
                  >
                    Login
                  </button>
                </div>
              )}

              <div className={locked ? "blur-sm pointer-events-none" : ""}>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    <h2 className="text-3xl font-bold text-gray-800">{day}</h2>

                    <p className="text-gray-600 mt-2">{data.plan}</p>
                  </div>

                  <div className="bg-blue-100 text-blue-700 px-5 py-3 rounded-2xl font-bold">
                    ₹{data.cost || data.total_day_cost || 0}
                  </div>
                </div>

                {data.places && data.places.length > 0 ? (
                  <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5 mt-7">
                    {data.places.map((place, i) => (
                      <PlaceCard
                        key={place + i}
                        place={place}
                        onClick={handlePlaceClick}
                      />
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-400 mt-4">No places available</p>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* HOTELS */}

      {token && (
        <div className="mt-10">
          <HotelSection hotels={hotels} onSelectHotel={setSelectedHotel} />
        </div>
      )}

      {/* SHARE */}

      {shareLink && (
        <div className="mt-8 bg-white rounded-3xl p-5 shadow-xl">
          <div className="flex items-center gap-2 mb-3">
            <FaShareAlt className="text-blue-600" />

            <h2 className="font-bold text-lg">Share Trip</h2>
          </div>

          <input
            value={shareLink}
            readOnly
            className="w-full border-2 border-gray-200 p-4 rounded-2xl outline-none"
          />
        </div>
      )}

      {/* PLACE MODAL */}

      {placeDetails && (
        <div className="fixed inset-0 z-[99999] bg-black/80 backdrop-blur-lg flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-5xl rounded-[35px] overflow-hidden shadow-2xl max-h-[95vh] overflow-y-auto">
            <div className="relative h-[250px] sm:h-[500px] bg-black">
              <img
                src={placeDetails.images?.[currentImg]}
                className="w-full h-full object-cover"
                alt="place"
              />

              <button
                onClick={() => setPlaceDetails(null)}
                className="absolute top-5 right-5 bg-black/50 backdrop-blur-lg text-white p-3 rounded-full"
              >
                <FaTimes />
              </button>

              <button
                onClick={() =>
                  setCurrentImg((prev) =>
                    prev === 0 ? placeDetails.images.length - 1 : prev - 1,
                  )
                }
                className="absolute left-5 top-1/2 -translate-y-1/2 bg-black/50 text-white p-4 rounded-full"
              >
                <FaChevronLeft />
              </button>

              <button
                onClick={() =>
                  setCurrentImg((prev) =>
                    prev === placeDetails.images.length - 1 ? 0 : prev + 1,
                  )
                }
                className="absolute right-5 top-1/2 -translate-y-1/2 bg-black/50 text-white p-4 rounded-full"
              >
                <FaChevronRight />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h2 className="text-3xl font-bold">{selectedPlace}</h2>

                  <div className="flex items-center gap-2 mt-3 text-yellow-500">
                    <FaStar />

                    <span className="font-semibold">
                      {placeDetails.rating || "4.5"} / 5
                    </span>
                  </div>
                </div>

                <button
                  onClick={async () => {
                    try {
                      /* ✅ CHECK LOGIN */

                      if (!token) {
                        alert("⚠️ You're not logged in. Please login first.");
                        return;
                      }

                      /* ✅ SAVE FAVORITE */

                      await axios.post(
                        "http://localhost:5000/api/favorites",
                        {
                          place: selectedPlace,
                        },
                        {
                          headers: {
                            Authorization: `Bearer ${token}`,
                          },
                        },
                      );

                      alert("❤️ Added to favorites!");
                    } catch (err) {
                      console.log(err);

                      if (err.response?.status === 401) {
                        alert("⚠️ Session expired. Please login again.");

                        localStorage.removeItem("token");

                        navigate("/login");

                        return;
                      }

                      alert("❌ Failed to save favorite");
                    }
                  }}
                  className="bg-red-500 text-white px-6 py-3 rounded-2xl flex items-center gap-2"
                >
                  <FaHeart />
                  Save
                </button>
              </div>

              <p className="text-gray-600 mt-6 leading-8">
                {placeDetails.description}
              </p>

              <div className="flex gap-3 overflow-x-auto mt-6 pb-2">
                {placeDetails.images?.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    onClick={() => setCurrentImg(i)}
                    className={`w-24 h-20 object-cover rounded-2xl cursor-pointer border-4 ${
                      i === currentImg
                        ? "border-blue-500"
                        : "border-transparent"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DESKTOP AI */}

      <div
        style={{
          position: "fixed",
          left: position.x,
          top: position.y,
          zIndex: 9999,
        }}
        className="hidden lg:block w-80 bg-white/90 backdrop-blur-2xl rounded-[30px] shadow-2xl border border-white/40 overflow-hidden"
      >
        <div
          onMouseDown={handleMouseDown}
          className="cursor-move p-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white flex items-center gap-3 font-bold"
        >
          <FaRobot />
          AI Assistant
        </div>

        <div className="max-h-60 overflow-y-auto p-4 space-y-3">
          {chatHistory.map((msg, i) => (
            <div
              key={i}
              className={`p-3 rounded-2xl text-sm ${
                msg.role === "user" ? "bg-blue-100 ml-10" : "bg-gray-100 mr-10"
              }`}
            >
              {msg.text}
            </div>
          ))}
        </div>

        <div className="p-4 border-t">
          <input
            value={chatMsg}
            onChange={(e) => setChatMsg(e.target.value)}
            placeholder="Edit itinerary..."
            className="w-full border-2 border-gray-200 rounded-2xl p-3 outline-none"
          />

          <div className="flex gap-3 mt-3">
            <VoiceAssistant
              onResult={(text) => {
                setChatMsg(text);
                sendChat(text);
              }}
            />

            <button
              onClick={() => sendChat()}
              className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-2xl font-semibold"
            >
              {loadingAI ? "Thinking..." : "Send"}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE AI */}

      {showMobileAI && (
        <div className="lg:hidden fixed inset-0 bg-black/60 z-[99999] flex items-end">
          <div className="w-full bg-white rounded-t-[35px] p-5 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <FaRobot />
                AI Assistant
              </h2>

              <button onClick={() => setShowMobileAI(false)}>
                <FaTimes />
              </button>
            </div>

            <div className="space-y-3 max-h-72 overflow-y-auto">
              {chatHistory.map((msg, i) => (
                <div
                  key={i}
                  className={`p-3 rounded-2xl text-sm ${
                    msg.role === "user" ? "bg-blue-100" : "bg-gray-100"
                  }`}
                >
                  {msg.text}
                </div>
              ))}
            </div>

            <input
              value={chatMsg}
              onChange={(e) => setChatMsg(e.target.value)}
              placeholder="Edit itinerary..."
              className="w-full border-2 border-gray-200 rounded-2xl p-3 outline-none mt-4"
            />

            <div className="flex gap-3 mt-4">
              <button
                onClick={startVoice}
                className="bg-purple-600 text-white px-5 rounded-2xl"
              >
                <FaMicrophone />
              </button>

              <button
                onClick={() => sendChat()}
                className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-2xl font-semibold flex items-center justify-center gap-2"
              >
                <FaPaperPlane />
                {loadingAI ? "Thinking..." : "Send"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Results;
