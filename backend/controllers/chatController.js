import axios from "axios";

export const chatFlow = async (req, res) => {
  try {
    const { formData } = req.body;

    console.log("FORM DATA:", formData);

    if (!formData || !formData.destination || !formData.days) {
      return res.status(400).json({
        success: false,
        error: "Missing required fields",
      });
    }

    const prompt = `
Create a ${formData.days}-day travel itinerary for ${formData.destination}.

Budget: ₹${formData.budget}
Interests: ${formData.interests}

Return ONLY valid JSON. No explanation, no markdown.

Format:
{
  "Day1": {
    "plan": "Visit places",
    "places": ["Place1", "Place2"],
    "cost": 2000
  }
}
`;

    const aiRes = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.1-8b-instant",
        messages: [{ role: "user", content: prompt }],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        },
      }
    );

    let raw = aiRes.data.choices[0].message.content;

    console.log("RAW AI:", raw);

    // ✅ REMOVE CODE BLOCKS
    raw = raw.replace(/```json|```/g, "").trim();

    // ✅ EXTRACT JSON ONLY (IMPORTANT FIX)
    const jsonMatch = raw.match(/\{[\s\S]*\}/);

    let itinerary;

    if (jsonMatch) {
      try {
        itinerary = JSON.parse(jsonMatch[0]);
      } catch (err) {
        console.log("JSON PARSE ERROR:", err);
      }
    }

    // ✅ FALLBACK (if AI still fails)
    if (!itinerary) {
      itinerary = {
        Day1: {
          plan: `Explore ${formData.destination}`,
          places: [formData.destination],
          cost: 2000,
        },
      };
    }

    // ✅ GENERATE LOCATIONS (FIX YOUR MAP ISSUE TOO)
    const locations = [
      {
        name: formData.destination,
      }
    ]

    res.json({
      success: true,
      itinerary,
      locations,
    });

  } catch (err) {
    console.error("CHAT ERROR:", err.response?.data || err.message);

    res.status(500).json({
      success: false,
      text: "Server error. Try again.",
    });
  }
};