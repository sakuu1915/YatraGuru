import axios from "axios";

const API_KEY = import.meta.env.VITE_PEXELS_API_KEY;

const getPlaceImage = async (place) => {
  try {
    const res = await axios.get(
      "https://api.pexels.com/v1/search",
      {
        headers: {
          Authorization: API_KEY,
        },
        params: {
          query: place,
          per_page: 5,
        },
      }
    );

    return res.data.photos[0]?.src?.medium || 
      "https://via.placeholder.com/400x300?text=No+Image";

  } catch (err) {
    console.error("Image fetch error:", err);
    return "https://via.placeholder.com/400x300?text=Error";
  }
};
export default getPlaceImage;