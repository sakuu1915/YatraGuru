import axios from "axios";

export const generateTrip = async (req, res) => {
  try {
    const {
      destination,
      startDate,
      endDate,
      budget,
      adults,
      children,
      travelStyle,
      hotelType,
      transport,
      interests,
    } = req.body;

    /* TOTAL MEMBERS */

    const totalMembers =
      Number(adults) + Number(children);

    /* TOTAL DAYS */

    const totalDays =
      Math.ceil(
        (new Date(endDate) -
          new Date(startDate)) /
          (1000 * 60 * 60 * 24)
      ) + 1;

    /* HOTEL PRICE LOGIC */

    let hotelBudget = "";

    if (hotelType === "Budget Hotel") {
      hotelBudget =
        "₹1500 - ₹3000 per night";
    } else if (hotelType === "3 Star") {
      hotelBudget =
        "₹3000 - ₹6000 per night";
    } else if (hotelType === "4 Star") {
      hotelBudget =
        "₹6000 - ₹12000 per night";
    } else if (hotelType === "5 Star") {
      hotelBudget =
        "₹12000 - ₹25000 per night";
    } else {
      hotelBudget =
        "₹8000 - ₹20000 per night";
    }

    /* PROMPT */

    const prompt = `
Create a REALISTIC professional AI travel itinerary in STRICT JSON format.

Trip Details:

Destination: ${destination}
Travel Dates: ${startDate} to ${endDate}
Total Days: ${totalDays}
Budget: ₹${budget}
Adults: ${adults}
Children: ${children}
Total Members: ${totalMembers}
Travel Style: ${travelStyle}
Hotel Type: ${hotelType}
Transport: ${transport}
Interests: ${interests.join(", ")}

IMPORTANT RULES:

1. Budget should be REALISTIC according to:
- Number of travelers
- Hotel type
- Food
- Transport
- Attraction ticket prices

2. Suggest REAL HOTELS available in ${destination}

3. Hotel price range should match:
${hotelBudget}

4. Include:
- Morning plan
- Afternoon plan
- Evening plan
- Places
- Food suggestions
- Real hotel names
- Estimated daily budget

5. Family friendly plans if children > 0

6. Use realistic Indian prices in INR

7. Generate exactly ${totalDays} days

8. Include ONLY real tourist attractions, landmarks, gardens,
lakes, temples, museums, parks, viewpoints, and activities that
actually exist in the destination.

9. Do NOT invent place names.

10. Do NOT include generic items such as:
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

inside the "places" array.

11. Every item in the "places" array must be a real,
searchable location on Google Maps.

12. If a place is not a physical tourist attraction,
do not add it to the "places" array.

13. Verify that all places belong to ${destination}
or are within 50 km of ${destination}.

IMPORTANT:
Return ONLY pure valid JSON.
No markdown.
No explanation.
No extra text.
All place names must be real locations that can be
successfully geocoded and routed on Google Maps/OpenStreetMap.
Never create fictional place names.

JSON FORMAT:

{
  "Day 1": {
    "morning": "Visit Baga Beach",
    "afternoon": "Lunch at Britto's",
    "evening": "Shopping at Tito's Lane",

    "places": [
  "Real Tourist Attraction 1",
  "Real Tourist Attraction 2"
],

    "food": [
      "Goan Fish Curry",
      "Seafood"
    ],

    "hotel": {
      "name": "Taj Resort Goa",
      "price_per_night": 8500
    },

    "transport_cost": 1500,

    "food_cost": 2500,

    "activity_cost": 2000,

    "total_day_cost": 14500
  }
}
`;

    /* GROQ API */

    const aiRes = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.1-8b-instant",

        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],

        temperature: 0.6,
        max_tokens: 4000,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    /* RAW RESPONSE */

    const result =
      aiRes.data?.choices?.[0]?.message
        ?.content || "";

    console.log(
      "RAW AI RESPONSE:",
      result
    );

    /* CLEAN */

    const cleaned = result
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    /* PARSE */

    let itinerary = {};

    try {
      itinerary = JSON.parse(cleaned);

    } catch (parseError) {

      console.log(
        "JSON Parse Error:",
        parseError
      );

      console.log(
        "Broken JSON:",
        cleaned
      );

      return res.status(500).json({
        success: false,
        message:
          "AI returned invalid JSON",
      });
    }

    /* TOTAL COST */

    let grandTotal = 0;

    Object.keys(itinerary).forEach((day) => {
      grandTotal +=
        itinerary[day]
          ?.total_day_cost || 0;
    });

    itinerary.total_cost = grandTotal;

    const locations = [
      {
        name : destination,
      },
    ];

    /* RESPONSE */

    return res.json({
      success: true,
      itinerary,
      locations,
    });

  } catch (err) {

    console.log(
      "AI ERROR:",
      err.response?.data || err.message
    );

    return res.status(500).json({
      success: false,
      message: "AI generation failed",
    });
  }
};