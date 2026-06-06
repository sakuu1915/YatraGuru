import { useJourney } from "../context/JourneyContext";
import { motion } from "framer-motion";

export default function Journey() {
  const { journeyItems, removeFromJourney, clearJourney } = useJourney();

  return (
    <div className="min-h-screen bg-black text-white px-6 py-10">
      <h1 className="text-3xl font-bold mb-6">🧭 My Journey</h1>

      {journeyItems.length === 0 ? (
        <p className="text-white/60">No experiences added yet.</p>
      ) : (
        <>
          <button
            onClick={clearJourney}
            className="mb-5 bg-red-600 px-4 py-2 rounded-lg"
          >
            Clear Journey
          </button>

          <div className="grid md:grid-cols-3 gap-6">
            {journeyItems.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white/10 rounded-xl overflow-hidden"
              >
                <img
                  src={item.img}
                  className="h-40 w-full object-cover"
                />

                <div className="p-4">
                  <h2 className="font-bold">{item.title}</h2>
                  <p className="text-sm text-white/60">{item.location}</p>

                  <button
                    onClick={() => removeFromJourney(item.id)}
                    className="mt-3 text-red-400"
                  >
                    Remove
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}