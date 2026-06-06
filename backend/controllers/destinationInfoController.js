import axios from "axios";

export const getDestinationInfo = async (req, res) => {
  try {
    const { name } = req.params;

    const systemPrompt = `
You are an expert AI travel guide.

IMPORTANT RULES:
- Return ONLY valid JSON
- No markdown
- No explanations
- No fake hotels
- Hotels must actually exist
- Use realistic prices in INR
- Use realistic ratings
- bookingUrl must be valid Booking.com search URL
- image must be a valid hotel/travel image URL
- Keep content tourist-friendly
- Return all fields

Return this EXACT JSON structure:

{
  "description": [
    "Point 1",
    "Point 2",
    "Point 3",
    "Point 4"
  ],

  "history": [
    "History point 1",
    "History point 2",
    "History point 3"
  ],

  "culture": [
    "Culture point 1",
    "Culture point 2",
    "Culture point 3"
  ],

  "places": [
    "Place 1",
    "Place 2",
    "Place 3",
    "Place 4",
    "Place 5"
  ],

  "food": [
    "Food 1",
    "Food 2",
    "Food 3",
    "Food 4"
  ],

  "bestTime": [
    "Best season",
    "Weather details",
    "Festival season"
  ],

  "budget": [
    "Budget option 1",
    "Budget option 2",
    "Luxury option"
  ],

  "idealDays": [
    "2 Days",
    "4 Days"
  ],

  "rating": "⭐ 4.7",

  "tips": [
    "Travel tip 1",
    "Travel tip 2",
    "Travel tip 3"
  ],

  "hotels": [
    {
      "name": "Real Hotel Name",
      "image": "https://images.unsplash.com/photo-1566073771259-6a8506099945",
      "rating": "4.7",
      "price": "₹12000/night",
      "bookingUrl": "https://www.booking.com/searchresults.html?ss=Hotel+Name"
    },

    {
      "name": "Real Hotel Name",
      "image": "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa",
      "rating": "4.5",
      "price": "₹8500/night",
      "bookingUrl": "https://www.booking.com/searchresults.html?ss=Hotel+Name"
    },

    {
      "name": "Real Hotel Name",
      "image": "https://images.unsplash.com/photo-1445019980597-93fa8acb246c",
      "rating": "4.8",
      "price": "₹15000/night",
      "bookingUrl": "https://www.booking.com/searchresults.html?ss=Hotel+Name"
    }
  ]
}
`;

    const userPrompt = `
Give complete travel information about ${name} with real hotels.
`;

    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.1-8b-instant",

        messages: [
          {
            role: "system",
            content: systemPrompt,
          },

          {
            role: "user",
            content: userPrompt,
          },
        ],

        temperature: 0.5,
      },

      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    let reply =
      response.data?.choices?.[0]?.message?.content || "";

    // CLEAN JSON

    reply = reply
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    let data = null;

    try {
      const match = reply.match(/\{[\s\S]*\}/);

      if (match) {
        data = JSON.parse(match[0]);
      }
    } catch (err) {
      console.log("JSON Parse Error:", err);
    }

    // FALLBACK

    if (!data) {
      data = {
        description: [`${name} is a famous tourist destination.`],

        history: [`${name} has rich historical importance.`],

        culture: ["Famous for local traditions"],

        places: [name],

        food: ["Local cuisine"],

        bestTime: ["October to March"],

        budget: ["₹10000 - ₹30000"],

        idealDays: ["3-5 Days"],

        rating: "⭐ 4.5",

        tips: ["Carry comfortable shoes"],

        hotels: [
          {
            name: `Luxury Hotel ${name}`,

            image:
              "https://images.unsplash.com/photo-1566073771259-6a8506099945",

            rating: "4.5",

            price: "₹10000/night",

            bookingUrl: `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(
              name
            )}`,
          },
        ],
      };
    }

    // EXTRA SAFETY FOR HOTEL LINKS

    if (data.hotels && Array.isArray(data.hotels)) {
      data.hotels = data.hotels.map((hotel) => ({
        ...hotel,

        image: `https://source.unsplash.com/600x400/?${encodeURIComponent(
    hotel.name + ",hotel"
  )}`,

        bookingUrl:
          hotel.bookingUrl ||
          `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(
            hotel.name + " " + name
          )}`,
      }));
    }

    res.status(200).json({
      success: true,
      data,
    });

  } catch (err) {
    console.log(
      "DESTINATION INFO ERROR:",
      err.response?.data || err.message
    );

    res.status(500).json({
      success: false,
      message: "Failed to fetch destination info",
    });
  }
};