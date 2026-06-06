import { useEffect, useState } from "react";
import {
  FaMapMarkerAlt,
  FaStar,
  FaHotel,
  FaWifi,
  FaSwimmingPool,
  FaUtensils,
  FaParking,
  FaArrowRight,
} from "react-icons/fa";

const HotelSection = ({
  hotels = [],
  onSelectHotel,
}) => {
  const [bestHotel, setBestHotel] =
    useState(null);

  useEffect(() => {
    if (!hotels.length) return;

    const best = [...hotels].sort(
      (a, b) => b.rating - a.rating
    )[0];

    setBestHotel(best);

    onSelectHotel?.(best);
  }, [hotels]);

  if (!hotels.length) {
    return (
      <div className="bg-white/80 backdrop-blur-xl rounded-[35px] p-10 shadow-2xl text-center border border-white/40">
        <div className="w-16 h-16 mx-auto border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>

        <p className="text-gray-500 mt-5 text-lg font-medium">
          Loading amazing hotels...
        </p>
      </div>
    );
  }

  return (
    <div className="mt-12">

      {/* HEADER */}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">

        <div className="flex items-center gap-4">

          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-4 rounded-2xl shadow-lg">
            <FaHotel className="text-white text-3xl" />
          </div>

          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-800">
              Recommended Hotels
            </h2>

            <p className="text-gray-500 mt-1">
              Find the perfect stay for your trip
            </p>
          </div>

        </div>

        <div className="bg-indigo-100 text-indigo-700 px-5 py-3 rounded-2xl font-bold shadow">
          {hotels.length} Hotels Found
        </div>

      </div>

      {/* GRID */}

      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-8">

        {hotels.map((hotel, i) => (

          <div
            key={hotel.id || i}
            onClick={() =>
              onSelectHotel?.(hotel)
            }
            className={`group relative bg-white rounded-[35px] overflow-hidden shadow-2xl border transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_25px_60px_rgba(0,0,0,0.18)] cursor-pointer ${
              bestHotel?.id === hotel.id
                ? "border-green-500"
                : "border-white"
            }`}
          >

            {/* RECOMMENDED BADGE */}

            {bestHotel?.id === hotel.id && (
              <div className="absolute top-5 left-5 z-20 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-xs px-4 py-2 rounded-full font-bold shadow-lg backdrop-blur-xl">
                ⭐ Best Choice
              </div>
            )}

            {/* IMAGE */}

            <div className="relative h-64 overflow-hidden">

              <img
                src={hotel.image}
                alt={hotel.name}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                onError={(e) => {
                  e.target.src =
                    "https://images.unsplash.com/photo-1566073771259-6a8506099945";
                }}
              />

              {/* OVERLAY */}

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

              {/* PRICE */}

              <div className="absolute bottom-5 right-5 bg-white/20 backdrop-blur-xl px-4 py-3 rounded-2xl border border-white/20">
                <p className="text-xs text-white/80">
                  Starting From
                </p>

                <h3 className="text-2xl font-bold text-white">
                  ₹{hotel.price}
                </h3>
              </div>

            </div>

            {/* CONTENT */}

            <div className="p-6">

              {/* TITLE */}

              <div className="flex items-start justify-between gap-3">

                <div>
                  <h2 className="text-2xl font-extrabold text-gray-800 line-clamp-1">
                    {hotel.name}
                  </h2>

                  <div className="flex items-center gap-2 mt-2 text-yellow-500 font-semibold">
                    <FaStar />

                    <span>
                      {hotel.rating}
                    </span>

                    <span className="text-gray-400 text-sm">
                      (120+ reviews)
                    </span>
                  </div>
                </div>

              </div>

              {/* ADDRESS */}

              <div className="flex items-start gap-3 mt-5 text-gray-500">

                <div className="bg-indigo-100 p-2 rounded-xl">
                  <FaMapMarkerAlt className="text-indigo-600" />
                </div>

                <p className="line-clamp-2 leading-6 text-sm">
                  {hotel.address}
                </p>

              </div>

              {/* FEATURES */}

              <div className="flex flex-wrap gap-3 mt-6">

                <div className="flex items-center gap-2 bg-slate-100 px-3 py-2 rounded-xl text-sm text-gray-700">
                  <FaWifi className="text-indigo-600" />
                  WiFi
                </div>

                <div className="flex items-center gap-2 bg-slate-100 px-3 py-2 rounded-xl text-sm text-gray-700">
                  <FaSwimmingPool className="text-cyan-600" />
                  Pool
                </div>

                <div className="flex items-center gap-2 bg-slate-100 px-3 py-2 rounded-xl text-sm text-gray-700">
                  <FaUtensils className="text-orange-500" />
                  Restaurant
                </div>

                <div className="flex items-center gap-2 bg-slate-100 px-3 py-2 rounded-xl text-sm text-gray-700">
                  <FaParking className="text-green-600" />
                  Parking
                </div>

              </div>

              {/* BUTTONS */}

              <div className="flex gap-3 mt-7">

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectHotel?.(hotel);
                  }}
                  className="flex-1 bg-slate-100 hover:bg-slate-200 text-gray-800 py-3 rounded-2xl font-semibold transition"
                >
                  View
                </button>

                <a
                  href={hotel.bookingLink}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) =>
                    e.stopPropagation()
                  }
                  className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-2xl font-semibold shadow-lg hover:scale-[1.03] transition"
                >
                  Book Now
                  <FaArrowRight className="text-sm" />
                </a>

              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HotelSection;