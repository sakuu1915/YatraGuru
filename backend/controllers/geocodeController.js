import axios from "axios";

export const getCoordinates = async (req, res) => {
  try {
    const { city } = req.query;

    if (!city) {
      return res.status(400).json({ error: "City required" });
    }

    const response = await axios.get(
      "https://api.geoapify.com/v1/geocode/search",
      {
        params: {
          text: city,
          limit: 1,
          apiKey: process.env.GEOAPIFY_KEY,
        },
      }
    );

    const result = response.data.features[0];

    if (!result) {
      return res.json({ lat: null, lng: null });
    }

    res.json({
      lat: result.geometry.coordinates[1],
      lng: result.geometry.coordinates[0],
    });
  } catch (err) {
    console.log("Geocode error:", err.message);
    res.status(500).json({ error: "Geocode failed" });
  }
};