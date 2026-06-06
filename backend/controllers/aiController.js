import axios from "axios";

export const generateExperiences = async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({
        success: false,
        message: "Prompt is required",
      });
    }

    const aiPrompt = `
Generate travel experiences based on: "${prompt}"

Return ONLY valid JSON:

{
  "experiences":[
    {
      "title":"Experience title",
      "description":"Short description",
      "category":"Adventure/Food/Culture/Nightlife",
      "price":"₹1000"
    }
  ]
}
`;

    const aiRes = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.1-8b-instant",
        messages: [
          {
            role: "system",
            content: "Return only JSON.",
          },
          {
            role: "user",
            content: aiPrompt,
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    let text =
      aiRes.data?.choices?.[0]?.message?.content || "";

    // Remove markdown if AI returns ```json
    text = text.replace(/```json|```/g, "").trim();

    let data = null;

    try {
      const match = text.match(/\{[\s\S]*\}/);

      if (match) {
        data = JSON.parse(match[0]);
      }
    } catch (err) {
      console.log("JSON Parse Error:", text);
    }

    // fallback
    if (!data) {
      data = {
        experiences: [
          {
            title: "Beach Sunset Walk",
            description: "Relaxing evening experience.",
            category: "Adventure",
            price: "₹500",
          },
          {
            title: "Street Food Tour",
            description: "Explore local food culture.",
            category: "Food",
            price: "₹800",
          },
        ],
      };
    }

    res.status(200).json({
      success: true,
      data,
    });

  } catch (err) {
    console.log(
      "AI ERROR:",
      err.response?.data || err.message
    );

    res.status(500).json({
      success: false,
      message: "AI generation failed",
    });
  }
};