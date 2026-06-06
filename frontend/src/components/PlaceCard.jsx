import { useEffect, useState } from "react";
import axios from "axios";

const PlaceCard = ({ place, onClick }) => {
  const placeName =
    typeof place === "string"
      ? place
      : place.name;

  const [imgSrc, setImgSrc] = useState("");

  const PEXELS_KEY =
    import.meta.env.VITE_PEXELS_API_KEY;

  useEffect(() => {
    const fetchImage = async () => {
      try {
        const res = await axios.get(
          "https://api.pexels.com/v1/search",
          {
            headers: {
              Authorization: PEXELS_KEY,
            },
            params: {
              query: placeName,
              per_page: 1,
            },
          }
        );

        const image =
          res.data.photos?.[0]?.src?.large;

        setImgSrc(
          image ||
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop"
        );
      } catch (err) {
        console.log(err);

        setImgSrc(
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop"
        );
      }
    };

    fetchImage();
  }, [placeName]);

  return (
    <div
      onClick={() => onClick(place)}
      className="group cursor-pointer bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-gray-100"
    >
      {/* IMAGE */}

      <div className="relative overflow-hidden">
        <img
          src={imgSrc}
          alt={placeName}
          className="w-full h-52 object-cover group-hover:scale-110 transition duration-700"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"></div>

        <div className="absolute bottom-3 left-3">
          <h3 className="text-white text-xl font-bold drop-shadow-lg">
            {placeName}
          </h3>
        </div>
      </div>

      {/* CONTENT */}

      <div className="p-4">
        <p className="text-sm text-gray-500 leading-6">
          Explore this amazing destination during your trip ✈️
        </p>

        <button className="mt-4 w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-2 rounded-xl font-semibold hover:opacity-90 transition">
          View Details
        </button>
      </div>
    </div>
  );
};

export default PlaceCard;