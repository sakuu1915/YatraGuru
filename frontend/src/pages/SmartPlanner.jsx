import { useState, useRef, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const SmartPlanner = () => {
  const navigate = useNavigate();
  const bottomRef = useRef();

  const [messages, setMessages] = useState([
    { role: "assistant", content: "📍 Where do you want to travel?" },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(0);

  const [formData, setFormData] = useState({
    destination: "",
    days: "",
    budget: "",
    interests: "",
  });

  const questions = [
    "📍 Where do you want to travel?",
    "📅 How many days?",
    "💰 What is your budget?",
    "🎯 What are your interests?",
  ];

  const options = [
    [],
    ["2", "3", "5", "7"],
    ["5000", "10000", "20000", "50000"],
    ["Adventure", "Food", "Nature", "Fun", "Relax"],
  ];
  const destinationSuggestions = ["Goa", "Manali", "Bali", "Dubai", "Kashmir"];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // 🔥 TYPING ANIMATION
  const addTypingMessage = (text) => {
    let i = 0;
    let current = "";

    const interval = setInterval(() => {
      current += text[i];
      i++;

      setMessages((prev) => {
        const last = prev[prev.length - 1];
        if (last?.typing) {
          return [
            ...prev.slice(0, -1),
            { role: "assistant", content: current, typing: true },
          ];
        }
        return [...prev, { role: "assistant", content: current, typing: true }];
      });

      if (i === text.length) {
        clearInterval(interval);
        setMessages((prev) => {
          const last = prev[prev.length - 1];
          return [
            ...prev.slice(0, -1),
            { role: "assistant", content: last.content },
          ];
        });
      }
    }, 20);
  };

  const handleInput = async (value) => {
    if (loading) return;

    const userInput = value || input;
    if (!userInput.trim()) return;

    const newMessages = [...messages, { role: "user", content: userInput }];

    setMessages(newMessages);
    setInput("");

    const updatedData = {
      ...formData,
      ...(step === 0 && { destination: userInput }),
      ...(step === 1 && { days: userInput }),
      ...(step === 2 && { budget: userInput }),
      ...(step === 3 && { interests: userInput }),
    };

    setFormData(updatedData);

    // 👉 NEXT QUESTION
    if (step < questions.length - 1) {
      setTimeout(() => {
        addTypingMessage(questions[step + 1]);
      }, 500);

      setStep(step + 1);
      return;
    }

    // 👉 FINAL STEP
    setLoading(true);
    localStorage.setItem("budget", updatedData.budget);

    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/chat`, {
        formData: updatedData,
      });

      if (res.data?.itinerary) {
        navigate("/results", {
          state: {
            itinerary: res.data.itinerary,
            locations: res.data.locations || [],
          },
        });
      } else {
        addTypingMessage("⚠️ Could not generate plan. Try again.");
      }
    } catch (err) {
      addTypingMessage("⚠️ Server error. Try again.");
    } finally {
      setLoading(false);
    }
  };
  const [listening, setListening] = useState(false);

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice not supported in this browser");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";

    recognition.start();
    setListening(true);

    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      setInput(text);
      setListening(false);
    };

    recognition.onerror = () => setListening(false);
  };

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-blue-50 to-white">
      {/* 🔥 HEADER + PROGRESS */}
      <div className="p-4 bg-white shadow">
        <h1 className="text-xl font-bold">✈️ AI Travel Planner</h1>

        {/* PROGRESS BAR */}
        <div className="mt-2 h-2 bg-gray-200 rounded-full">
          <div
            className="h-2 bg-blue-500 rounded-full transition-all"
            style={{ width: `${((step + 1) / 4) * 100}%` }}
          ></div>
        </div>

        <p className="text-sm text-gray-500 mt-1">Step {step + 1} / 4</p>
      </div>

      {/* 💬 CHAT */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`p-3 rounded-xl max-w-md ${
              msg.role === "user"
                ? "bg-blue-500 text-white ml-auto"
                : "bg-white shadow"
            }`}
          >
            {msg.content}
          </div>
        ))}

        {loading && (
          <div className="text-gray-500 animate-pulse">AI is thinking...</div>
        )}

        <div ref={bottomRef}></div>
      </div>

      {/* 🔥 QUICK OPTIONS */}
      {options[step]?.length > 0 && (
        <div className="flex gap-2 flex-wrap p-3">
          {options[step].map((opt, i) => (
            <button
              key={i}
              onClick={() => handleInput(opt)}
              className="px-4 py-2 bg-white border rounded-full shadow hover:bg-blue-100 transition"
            >
              {opt}
            </button>
          ))}
        </div>
      )}

      {/* INPUT */}
      {/* 🔥 DESTINATION SUGGESTIONS (STEP 0 ONLY) */}
      {step === 0 && (
        <div className="flex gap-2 flex-wrap p-3">
          {destinationSuggestions.map((place, i) => (
            <button
              key={i}
              onClick={() => handleInput(place)}
              className="px-4 py-2 bg-white border rounded-full shadow hover:bg-blue-100 transition"
            >
              {place}
            </button>
          ))}
        </div>
      )}
      <div className="flex p-3 border-t bg-white">
        <input
          className="flex-1 border p-3 rounded-l-lg"
          placeholder="Type your answer..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          onClick={startListening}
          className={`px-3 ${listening ? "text-red-500" : "text-gray-600"}`}
        >
          🎤
        </button>
        <button
          onClick={() => handleInput()}
          className="bg-blue-600 text-white px-4 rounded-r-lg"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default SmartPlanner;
