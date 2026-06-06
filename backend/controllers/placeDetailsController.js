import axios from "axios";

export const getPlaceDetails = async (req, res) => {
  try {
    const { place } = req.query;

    if (!place) {
      return res.status(400).json({ error: "Place required" });
    }

    // AI Description
    const aiRes = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.1-8b-instant",
        messages: [
          {
            role: "user",
            content: `Give short tourist description of ${place}`,
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        },
      }
    );

    const description =
      aiRes.data.choices[0].message.content || "No description";

    // Images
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

    const images = imgRes.data.results.map((img) => img.urls.small);

    res.json({ description, images });

  } catch (err) {
    console.log(err.message);
    res.status(500).json({ error: "Failed" });
  }
};