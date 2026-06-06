import { Swiper, SwiperSlide } from "swiper/react";
import { motion } from "framer-motion";
import {
  FaSuitcaseRolling,
  FaCameraRetro,
  FaPassport,
  FaHeadphones,
} from "react-icons/fa";

import "swiper/css";

const MustHaveSlider = () => {
  const items = [
    { name: "Travel Bags", icon: <FaSuitcaseRolling /> },
    { name: "Luxury Camera", icon: <FaCameraRetro /> },
    { name: "Passport Cover", icon: <FaPassport /> },
    { name: "Headphones", icon: <FaHeadphones /> },
  ];

  return (
    <section className="relative py-24 px-4 md:px-10 overflow-hidden">
      
      {/* 🌈 Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-indigo-800 to-purple-900"></div>

      {/* ✨ Glow Circles */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-blue-400 opacity-30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-purple-400 opacity-30 rounded-full blur-3xl"></div>

      {/* Content */}
      <div className="relative z-10">
        
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-white mb-12 text-center"
        >
          ✈️ Travel Must Haves
        </motion.h2>

        <div className="max-w-7xl mx-auto">
          <Swiper
            spaceBetween={20}
            breakpoints={{
              320: { slidesPerView: 1.2 },
              768: { slidesPerView: 3 },
              1200: { slidesPerView: 4 },
            }}
          >
            {items.map((item, i) => (
              <SwiperSlide key={i}>
                
                <motion.div
                  whileHover={{ scale: 1.08, rotate: 1 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.2 }}
                  className="backdrop-blur-lg bg-white/10 border border-white/20 
                             p-8 rounded-3xl shadow-xl text-center 
                             flex flex-col items-center gap-4
                             hover:bg-white/20 transition-all duration-300"
                >
                  
                  {/* Icon */}
                  <div className="text-4xl text-white bg-white/20 p-4 rounded-full shadow-lg">
                    {item.icon}
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-semibold text-white">
                    {item.name}
                  </h3>

                  {/* Subtitle */}
                  <p className="text-sm text-gray-200">
                    Must-have for every traveler
                  </p>

                </motion.div>

              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default MustHaveSlider;