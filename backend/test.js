import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI("AIzaSyCh2YS-jq3onjSRlZkGd4OREuwSeDd8_m8");

async function run() {
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });

  const result = await model.generateContent("Hello");
  const response = await result.response;

  console.log(response.text());
}

run();