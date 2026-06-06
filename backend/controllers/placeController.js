import axios from "axios";

export const getPlaceDetails = async (req, res) => {
  try {
    const { place } = req.query;

    if (!place) {
      return res.status(400).json({ error: "Place required" });
    }

    /* 📖 WIKIPEDIA */
    const wikiRes = await axios.get(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(place)}`
    );

    const description = wikiRes.data.extract || "No description available";

    /* 📸 UNSPLASH */
    const imgRes = await axios.get(
      "https://api.unsplash.com/search/photos",
      {
        params: {
          query: place,
          per_page: 5,
          client_id: process.env.UNSPLASH_KEY,
        },
      }
    );

    const images = imgRes.data.results.map((img) => img.urls.regular);

    res.json({
      description,
      images,
      rating: (Math.random() * 1 + 4).toFixed(1),
    });

  } catch (err) {
    console.log("Place error:", err.message);
    res.status(500).json({ error: "Failed to fetch place details" });
  }
};