import axios from "axios";

const getMedia = async (req, res) => {
  try {
    const { place } = req.query;

    // 📸 UNSPLASH IMAGES
    const imgRes = await axios.get(
      `https://api.unsplash.com/search/photos`,
      {
        params: {
          query: place,
          per_page: 6,
        },
        headers: {
          Authorization: `Client-ID ${process.env.UNSPLASH_KEY}`,
        },
      }
    );

    const images = imgRes.data.results.map((img) => img.urls.regular);

    // 🎥 FREE YouTube search embed (NO API KEY)
    const video = `https://www.youtube.com/embed?listType=search&list=${place
      .replaceAll(" ", "+")
      .concat("+travel+vlog")}`;

    res.json({
      images,
      video,
    });
  } catch (err) {
    console.log(err.message);
    res.status(500).json({ message: "Media error" });
  }
};
export default getMedia ;