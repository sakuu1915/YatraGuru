import Favorite from "../models/Favorite.js";

// ❤️ Add favorite
export const addFavorite = async (req, res) => {
  try {
    const { place, image } = req.body;

    const exists = await Favorite.findOne({
      user: req.user._id,
      place,
    });

    if (exists) {
      return res.status(400).json({ message: "Already saved" });
    }

    const fav = await Favorite.create({
      user: req.user._id,
      place,
      image,
    });

     if (global.io) {
      global.io.emit("favoriteAdded", {
        place,
        user: req.user.name,
      });
    }

    res.status(201).json(fav);
  } catch (err) {
    res.status(500).json({ message: "Error saving favorite" });
  }
};

// 📄 Get favorites
export const getFavorites = async (req, res) => {
  try {
    const favs = await Favorite.find({
      user: req.user._id,
    });

    res.json(favs);
  } catch (err) {
    res.status(500).json({ message: "Error fetching favorites" });
  }
};

// ❌ Remove
export const removeFavorite = async (req, res) => {
  try {
    await Favorite.findByIdAndDelete(req.params.id);
    res.json({ message: "Removed" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting favorite" });
  }
};