import axios from "axios";

export const generateGuide = async (req, res) => {
  const { slug } = req.params;

  try {
    const prompt = `
You are a professional travel AI assistant.

Generate a travel guide for: "${slug}"

STRICT RULES:
- Return ONLY valid JSON
- No markdown (no \`\`\`)
- No explanation text
- No trailing commas
- Images must be Unsplash URLs
- Keep all arrays as simple strings (NOT objects)

FORMAT:
{
  "title": "",
  "description": "",
  "images": ["url1", "url2", "url3"],
  "bestSeason": "",
  "idealDays": "",
  "budget": "",
  "travelType": "",
  "topPlaces": ["place1", "place2"],
  "food": ["food1", "food2"],
  "tips": ["tip1", "tip2"],
  "itinerary": ["Day 1: ...", "Day 2: ..."]
}
`;

    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.1-8b-instant",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    let content = response.data.choices[0].message.content;

    // 🔥 SAFE CLEANING
    content = content
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    let parsed;

    try {
      parsed = JSON.parse(content);
    } catch (err) {
      console.log("JSON PARSE FAILED:", content);

      return res.status(500).json({
        error: "Invalid AI response format",
      });
    }

    res.json(parsed);
  } catch (err) {
    console.log("GROQ ERROR:", err.message);
    res.status(500).json({ error: "AI guide generation failed" });
  }
};