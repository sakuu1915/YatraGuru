import axios from "axios";

export const optimizeBudget = async (req, res) => {
  try {
    const { itinerary, budget } = req.body;

    const prompt = `
Reduce cost to ₹${budget}

Return JSON only.

${JSON.stringify(itinerary)}
`;

    const aiRes = await axios.post(
  "https://api.groq.com/openai/v1/chat/completions",
  {
    model: "llama-3.1-8b-instant",
    messages: [
      { role: "system", content: "Return only valid JSON." },
      { role: "user", content: prompt }
    ],
    temperature: 0.2
  },
  {
    headers: {
      Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      "Content-Type": "application/json"
    }
  }
);

    let text = aiRes.data.choices[0].message.content;
    text = text.replace(/```json|```/g, "").trim();

    res.json({
      success: true,
      itinerary: JSON.parse(text),
    });

  } catch {
    res.status(500).json({ error: "Budget optimize failed" });
  }
};