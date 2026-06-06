import axios from "axios";
import Destination from "../models/Destination.js";


// ✅ GET ALL DESTINATIONS
export const getDestinations = async (req, res) => {
  try {
    const data = await Destination.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      destinations: data,
    });
  } catch (err) {
    console.log("GET DEST ERROR:", err.message);

    res.status(500).json({
      success: false,
      message: "Error fetching destinations",
    });
  }
};


// ✅ ADD DESTINATION (ADMIN)
export const addDestination = async (req, res) => {
  try {
    const { name, image } = req.body;

    // 🔴 VALIDATION
    if (!name || !image) {
      return res.status(400).json({
        success: false,
        message: "Name and image are required",
      });
    }

    // 🔴 DUPLICATE CHECK
    const exists = await Destination.findOne({ name });

    if (exists) {
      return res.status(400).json({
        success: false,
        message: "Destination already exists",
      });
    }

    const newDest = new Destination({
      name,
      image,
    });

    await newDest.save();

    res.status(201).json({
      success: true,
      message: "Destination added successfully",
      destination: newDest,
    });

  } catch (err) {
    console.log("ADD DEST ERROR:", err.message);

    res.status(500).json({
      success: false,
      message: "Error adding destination",
    });
  }
};

// ✅ UPDATE DESTINATION
export const updateDestination =
  async (req, res) => {
    try {

      const updated =
        await Destination.findByIdAndUpdate(
          req.params.id,
          req.body,
          { new: true }
        );

      res.status(200).json({
        success: true,
        destination: updated,
      });

    } catch (err) {

      console.log(
        "UPDATE ERROR:",
        err.message
      );

      res.status(500).json({
        success: false,
        message:
          "Error updating destination",
      });

    }
  };

  // ✅ DELETE DESTINATION
export const deleteDestination =
  async (req, res) => {
    try {

      await Destination.findByIdAndDelete(
        req.params.id
      );

      res.status(200).json({
        success: true,
        message:
          "Destination deleted",
      });

    } catch (err) {

      console.log(
        "DELETE ERROR:",
        err.message
      );

      res.status(500).json({
        success: false,
        message:
          "Error deleting destination",
      });

    }
  };


// ✅ AI DESTINATION INFO
export const getDestinationInfo = async (req, res) => {
  try {
    const { place } = req.body;

    if (!place) {
      return res.status(400).json({
        success: false,
        message: "Place is required",
      });
    }

    const prompt = `
Give travel information about ${place}

Return ONLY valid JSON:
{
  "name": "${place}",
  "description": "short intro",
  "history": "history in 4-5 lines",
  "places": ["Place1", "Place2", "Place3"],
  "food": ["Local dish 1", "Local dish 2", "Local dish 3"],
  "tips": ["Tip 1", "Tip 2", "Tip 3"]
}
`;

    const aiRes = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.1-8b-instant",
        messages: [
          { role: "system", content: "Return only JSON." },
          { role: "user", content: prompt },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        },
      }
    );

    let text = aiRes.data?.choices?.[0]?.message?.content || "";

    // ✅ CLEAN JSON
    text = text.replace(/```json|```/g, "").trim();

    let data = null;

    try {
      const match = text.match(/\{[\s\S]*\}/);
      if (match) data = JSON.parse(match[0]);
    } catch (err) {
      console.log("JSON PARSE ERROR:", text);
    }

    // ✅ FALLBACK
    if (!data) {
      data = {
        name: place,
        description: `${place} is a popular tourist destination.`,
        history: `${place} has a rich cultural history.`,
        places: ["City Center", "Famous Temple", "Local Market"],
      };
    }

    res.status(200).json({
      success: true,
      data,
    });

  } catch (err) {
    console.log("AI ERROR:", err.response?.data || err.message);

    res.status(500).json({
      success: false,
      message: "AI failed",
    });
  }
};