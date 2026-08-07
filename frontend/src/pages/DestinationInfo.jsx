import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css/navigation";
import "swiper/css/pagination";
import ReviewSection from "../components/ReviewSection";

export default function DestinationInfo() {
  const { place } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
   const [images, setImages] = useState([]);
 const [hotelImages, setHotelImages] = useState({});

  useEffect(() => {
    const fetchInfo = async () => {
  try {

    const res = await axios.get(
      `${import.meta.env.VITE_API_URL}/api/destination-info/${place}`
    );

    setData(res.data.data);

  } catch (err) {

    console.log(
      "DESTINATION ERROR:",
      err
    );

  }
};
const fetchHotelImage = async (hotelName) => {
  try {
    const res = await axios.get("https://api.pexels.com/v1/search", {
      headers: {
        Authorization: import.meta.env.VITE_PEXELS_API_KEY,
      },
      params: {
        query: hotelName + " hotel",
        per_page: 1,
      },
    });

    return res.data.photos?.[0]?.src?.medium || null;
  } catch (err) {
    console.log("PEXELS ERROR:", err);
    return null;
  }
};
    const fetchMedia = async () => {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/media`, {
        params: { place },
      });

      setImages(res.data.images || []);
    };

    if (place) {
      fetchInfo();
      fetchMedia();
    }
  }, [place]);
   useEffect(() => {
    const loadHotelImages = async () => {
      if (!data?.hotels) return;

      const imgMap = {};

      for (let hotel of data.hotels) {
        const img = await axios
          .get("https://api.pexels.com/v1/search", {
            headers: {
              Authorization: import.meta.env.VITE_PEXELS_API_KEY,
            },
            params: {
              query: hotel.name + " hotel",
              per_page: 1,
            },
          })
          .then((res) => res.data.photos?.[0]?.src?.medium)
          .catch(() => null);

        imgMap[hotel.name] = img;
      }

      setHotelImages(imgMap);
    };

    loadHotelImages();
  }, [data]);

  if (!data) {
    return (
      <div className="h-screen flex items-center justify-center text-gray-500">
        Loading amazing destination...
      </div>
    );
  }
  const handlePlanTrip = () => {
    navigate("/planner", {
      state: { destination: place },
    });
  };

  return (
    <div className="bg-gradient-to-b from-slate-50 to-white min-h-screen">
      {/* 🌄 HERO */}
      <div
        className="relative h-[500px] bg-cover bg-center flex items-center justify-center text-center"
        style={{
          backgroundImage: `url(${
            images[0] ||
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
          })`,
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center">
          {/* City Name */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-white text-5xl md:text-6xl font-bold drop-shadow-2xl"
          >
            {place}
          </motion.h1>

          {/* 🚀 Button BELOW city name */}
          <motion.button
            onClick={handlePlanTrip}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="mt-6 px-8 py-3 rounded-full 
                 bg-gradient-to-r from-blue-500 to-indigo-600 
                 text-white font-semibold text-lg 
                 shadow-xl hover:shadow-2xl transition"
          >
            Plan Now
          </motion.button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12 space-y-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            {
              label: "Best Time",
              value: data.bestTime?.[0] || "October - March",
            },

            {
              label: "Rating",
              value: data.rating || "⭐ 4.5",
            },

            {
              label: "Budget",
              value: data.budget?.[0] || "₹10k - ₹25k",
            },

            {
              label: "Ideal Days",
              value: data.idealDays?.[0] || "3-5 Days",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-md p-4 text-center hover:shadow-lg transition"
            >
              <p className="text-sm text-gray-500">{item.label}</p>
              <p className="font-bold text-gray-800">{item.value}</p>
            </div>
          ))}
        </div>

        {/* 📌 ABOUT */}
        <Section title="About Destination">
          <ul className="space-y-3">
            {data.description?.map((item, i) => (
              <li key={i} className="flex gap-3 text-gray-700">
                <span className="text-blue-600 font-bold">•</span>

                {item}
              </li>
            ))}
          </ul>
        </Section>
        {/* 🏛 HISTORY */}
        <Section title="History">
          {Array.isArray(data.history) ? (
            <ul className="space-y-3">
              {data.history.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-700">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="space-y-3">
              {data.history
                ?.split(".")
                .filter(Boolean)
                .map((line, i) => (
                  <div key={i} className="flex items-start gap-3 text-gray-700">
                    <span className="text-blue-600 mt-1">•</span>

                    <p>{line.trim()}.</p>
                  </div>
                ))}
            </div>
          )}
        </Section>

        {/* 📍 PLACES */}
        <Section title="Must Visit Places">
          <div className="flex flex-wrap gap-3">
            {data.places?.map((p, i) => (
              <span
                key={i}
                className="bg-gradient-to-r from-blue-100 to-indigo-100 
                           text-blue-700 px-4 py-2 rounded-full text-sm 
                           hover:scale-105 transition"
              >
                {p}
              </span>
            ))}
          </div>
        </Section>

        {/* 📸 GALLERY */}
        <Section title="Gallery">
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={20}
            slidesPerView={1.2}
            centeredSlides={true}
            navigation
            pagination={{ clickable: true }}
            breakpoints={{
              768: { slidesPerView: 1.5 },
              1024: { slidesPerView: 2 },
            }}
          >
            {images.map((img, i) => (
              <SwiperSlide key={i}>
                <div className="relative group overflow-hidden rounded-3xl shadow-lg">
                  {/* Image */}
                  <img
                    src={img}
                    className="h-[350px] w-full object-cover 
                       transition duration-500 
                       group-hover:scale-110"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition"></div>

                  {/* Gradient bottom fade */}
                  <div
                    className="absolute bottom-0 left-0 w-full h-24 
                          bg-gradient-to-t from-black/60 to-transparent"
                  ></div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </Section>

        {/* 🍜 FOOD */}
        {data.food && (
          <Section title="Local Food">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {data.food.map((f, i) => (
                <div
                  key={i}
                  className="bg-white shadow border rounded-xl p-4 text-center 
                             hover:shadow-md hover:-translate-y-1 transition"
                >
                  🍽 {f}
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* 💡 TIPS */}
        {data.tips && (
          <Section title="Travel Tips">
            <ul className="space-y-2 text-gray-700">
              {data.tips.map((t, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-green-500">✔</span> {t}
                </li>
              ))}
            </ul>
          </Section>
        )}

        {/* 🏨 HOTELS */}
        <Section title="Hotels">
          {data.hotels?.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.hotels.map((hotel, i) => (
                <div
                  key={i}
                  className="bg-white rounded-3xl overflow-hidden shadow-lg group"
                >
                  <div className="overflow-hidden relative">

                    <img
                      src={
                        hotelImages[hotel.name] ||
                        "https://images.unsplash.com/photo-1566073771259-6a8506099945"
                      }
                      alt={hotel.name}
                      className="h-56 w-full object-cover group-hover:scale-110 transition duration-500"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>

                    <div className="absolute bottom-4 left-4">
                      <h3 className="text-white text-xl font-bold">
                        {hotel.name}
                      </h3>
                      <p className="text-yellow-300 font-medium">
                        ⭐ {hotel.rating || "4.5"}
                      </p>
                    </div>

                  </div>

                  <div className="p-5">
                    <h4 className="text-2xl font-bold text-blue-600">
                      {hotel.price}
                    </h4>

                    <a
                      href={hotel.bookingUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="block text-center bg-blue-600 text-white py-3 rounded-2xl mt-4"
                    >
                      Book Now
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center text-gray-500 py-10">
              Loading hotels...
            </div>
          )}
        </Section>

        <ReviewSection place={place} />
      </div>
    </div>
  );
}
function Section({ title, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-md"
    >
      <h2 className="text-xl font-bold mb-4 text-gray-800">{title}</h2>
      {children}
    </motion.div>
  );
}
