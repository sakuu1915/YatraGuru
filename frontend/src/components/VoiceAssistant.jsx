import { useState } from "react";

const VoiceAssistant = ({ onResult }) => {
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
      onResult(text); // 🔥 send to parent
      setListening(false);
    };

    recognition.onerror = () => setListening(false);
  };

  return (
    <button
      onClick={startListening}
      className={`px-4 py-2 rounded text-white ${
        listening ? "bg-red-500" : "bg-purple-600"
      }`}
    >
      🎤 {listening ? "Listening..." : "Speak"}
    </button>
  );
};

export default VoiceAssistant;