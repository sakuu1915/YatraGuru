import axios from "axios";

export const editItinerary = async (req, res) => {
  try {
    const { message, currentItinerary } = req.body;

    if (!message || !currentItinerary) {
      return res.status(400).json({
        success: false,
        error: "Missing data",
      });
    }

    const prompt = `
You are a JSON API.

Update the travel itinerary based on user instruction.

Modify only:
- places
- plan
- cost

STRICT RULES:
- Return ONLY valid JSON
- Do NOT add explanation
- Keep same structure
- Keep all days (Day1, Day2...)
- Modify only what user asked

User Instruction:
"${message}"

Current Itinerary:
${JSON.stringify(currentItinerary)}
`;

    const aiRes = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.1-8b-instant",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.3, // 🔥 less randomness
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        },
      }
    );

    let raw = aiRes.data.choices[0].message.content;

    raw = raw.replace(/```json|```/g, "").trim();
    
    const match = raw.match(/\{[\s\S]*\}/);

    let itinerary;

    if (match) {
      try {
        itinerary = JSON.parse(match[0]);
      } catch (e) {
        console.log("JSON parse failed:", raw);
        itinerary = currentItinerary;
      }
    } else {
      console.log("No JSON found:", raw);
      itinerary = currentItinerary;
    }

    res.json({
      success: true,
      itinerary,
    });

  } catch (err) {
    console.log("EDIT ERROR:", err.message);

    res.status(500).json({
      success: false,
      error: "Edit failed",
    });
  }
};