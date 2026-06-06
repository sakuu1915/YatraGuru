import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

const images = [
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1",
];

const Hero = () => {
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleSearch = () => {
    if (!input) return;
    navigate("/planner", { state: { destination: input } });
  };

  return (
    <div className="h-screen relative overflow-hidden">

      {/* 🔥 Image Transition */}
      <AnimatePresence>
        <motion.img
          key={index}
          src={images[index]}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute w-full h-full object-cover"
        />
      </AnimatePresence>

      {/* 🎨 Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70"></div>

      {/* ✨ Floating Glow Lights */}
      <div className="absolute top-20 left-20 w-40 h-40 bg-blue-400 opacity-20 blur-3xl rounded-full animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-40 h-40 bg-purple-400 opacity-20 blur-3xl rounded-full animate-pulse"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-white px-4">

        {/* 🔥 Heading (Fixed + Premium Typing) */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <TypeAnimation
            sequence={[
              "Discover Your Next Journey ✈️",
               3000, // wait after typing
                "",   // delete text
                800,
            ]}
            speed={30}
            deletionSpeed={40}
            repeat={Infinity}
            cursor={true}
            wrapper="span"
            className="text-4xl md:text-6xl font-bold leading-tight 
                       bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 
                       bg-clip-text text-transparent 
                       drop-shadow-[0_0_20px_rgba(147,197,253,0.8)]"
          />

          {/* 💫 Custom Cursor */}
          <motion.span
            className="inline-block ml-2 w-[3px] h-[1em] bg-white align-middle"
            animate={{
              opacity: [1, 0, 1],
              boxShadow: [
                "0 0 5px #fff",
                "0 0 15px #60a5fa",
                "0 0 5px #fff",
              ],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
            }}
          />
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-4 text-lg text-gray-200 text-center"
        >
          AI-powered travel planning made simple
        </motion.p>

        {/* 🔍 Search */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8 w-full max-w-xl"
        >
          <div className="flex items-center bg-white/10 backdrop-blur-xl border border-white/20 rounded-full px-4 py-3 shadow-2xl">

            <input
              type="text"
              placeholder="Plan a 5-day trip to Goa..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-transparent outline-none text-white placeholder-gray-300 px-2"
            />

            <button
              onClick={handleSearch}
              className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:scale-105 transition px-6 py-2 rounded-full text-white font-semibold shadow-lg"
            >
              Plan
            </button>
          </div>

          {/* Suggestions */}
          <div className="flex flex-wrap gap-3 mt-5 justify-center">
            {[
              "Goa beach trip",
              "Manali adventure",
              "Kerala backwaters",
              "Dubai luxury trip",
            ].map((item, i) => (
              <motion.button
                key={i}
                onClick={() => setInput(item)}
                whileHover={{ scale: 1.1 }}
                className="bg-white/10 backdrop-blur-lg px-4 py-2 rounded-full text-sm border border-white/20 hover:bg-white/20 transition"
              >
                {item}
              </motion.button>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default Hero;