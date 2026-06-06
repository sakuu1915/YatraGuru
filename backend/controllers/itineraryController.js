import axios from "axios";

export const generateItinerary = async (req, res) => {
  try {
    const { destination, days, budget, interests } = req.body;

    /* ✅ VALIDATION */
    if (!destination || !days) {
      return res.status(400).json({
        success: false,
        error: "Destination and days required",
      });
    }

    /* 🧠 PROMPT */
    const prompt = `
Create a ${days}-day travel itinerary for ${destination}.

Budget: ₹${budget}
Interests: ${interests}

IMPORTANT RULES:

1. Include ONLY real tourist attractions and landmarks.

2. Do NOT invent place names.

3. Every place must exist on Google Maps/OpenStreetMap.

4. Do NOT include:
- Hotel Stay
- Houseboat Stay
- Breakfast
- Lunch
- Dinner
- Shopping
- Taxi Ride
- Airport Transfer
- Check-in
- Check-out

inside the places array.

5. Places must belong to ${destination} or nearby areas.

6. Use realistic travel plans and costs.

7. Return exactly ${days} days.

Return ONLY valid JSON.

Example:

{
  "Day1": {
    "plan": "Visit famous attractions",
    "places": [
      "Shalimar Bagh",
      "Nishat Bagh"
    ],
    "cost": 2000
  }
}
`;

    /* 🔥 AI CALL */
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

    /* ✅ CLEAN JSON */
    raw = raw.replace(/```json|```/g, "").trim();

    let itinerary = null;

    try {
      const match = raw.match(/\{[\s\S]*\}/);
      if (match) itinerary = JSON.parse(match[0]);
    } catch (err) {
      console.log("JSON ERROR:", err);
    }

    /* 🔁 FALLBACK */
    if (!itinerary) {
      itinerary = {
        Day1: {
          plan: `Explore ${destination}`,
          places: [destination],
          cost: 2000,
        },
      };
    }

    /* 🌍 GEOAPIFY (FREE LOCATION) */
    let locations = [];

    try {
      const geo = await axios.get(
        "https://api.geoapify.com/v1/geocode/search",
        {
          params: {
            text: destination,
            apiKey: process.env.GEOAPIFY_KEY,
          },
        }
      );

      const loc = geo.data.features?.[0];

      if (loc) {
        locations.push({
          name: destination,
          lat: loc.geometry.coordinates[1],
          lng: loc.geometry.coordinates[0],
        });
      }
    } catch {
      console.log("Geoapify failed");
    }

    /* 🔁 FALLBACK LOCATION */
    if (!locations.length) {
      locations.push({
        name: destination,
        lat: 20.5937,
        lng: 78.9629,
      });
    }

    /* ✅ RESPONSE */
    res.json({
      success: true,
      itinerary,
      locations,
    });

  } catch (err) {
    console.error("ITINERARY ERROR:", err.response?.data || err.message);

    res.status(500).json({
      success: false,
      error: "Failed to generate itinerary",
    });
  }
};