import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

/* SWIPER */
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { Navigation } from "swiper/modules";
import "swiper/css/navigation";
import "swiper/css";

export default function PopularDestinations() {

  const [data, setData] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {

    const fetchDestinations = async () => {

      try {

        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/destinations`
        );

        setData(
          res.data.destinations || []
        );

      } catch (err) {

        console.log(err);

      }
    };

    fetchDestinations();

  }, []);

  const handleClick = (place) => {

    navigate(`/destination/${place}`);

  };

  return (

    <section className="py-24 px-6 bg-gradient-to-b from-white to-slate-100 overflow-hidden">

      <div className="max-w-7xl mx-auto">

        {/* HEADING */}

        <motion.h2
          initial={{
            opacity: 0,
            y: 40,
          }}

          whileInView={{
            opacity: 1,
            y: 0,
          }}

          transition={{
            duration: 0.6,
          }}

          className="text-3xl md:text-5xl font-bold text-center mb-16 text-gray-800"
        >

          🌍 Popular Destinations

        </motion.h2>

        {/* SLIDER */}

        <Swiper

          modules={[Autoplay, Navigation]}

          navigation={true}

          spaceBetween={30}

          slidesPerView={1}

          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}

          loop={true}

          breakpoints={{

            640: {
              slidesPerView: 1,
            },

            768: {
              slidesPerView: 2,
            },

            1024: {
              slidesPerView: 3,
            },

          }}
        >

          {data.map((d, i) => (

            <SwiperSlide key={i}>

              <motion.div

                onClick={() =>
                  handleClick(d.name)
                }

                initial={{
                  opacity: 0,
                  y: 50,
                }}

                whileInView={{
                  opacity: 1,
                  y: 0,
                }}

                transition={{
                  delay: i * 0.2,
                }}

                whileHover={{
                  y: -10,
                }}

                className="cursor-pointer rounded-3xl overflow-hidden bg-white shadow-lg hover:shadow-2xl transition duration-300 group"
              >

                {/* IMAGE */}

                <div className="relative overflow-hidden">

                  <img
                    src={d.image}
                    alt={d.name}
                    className="h-64 w-full object-cover group-hover:scale-110 transition duration-500"
                  />

                  {/* OVERLAY */}

                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition"></div>

                  {/* DESTINATION NAME */}

                  <div className="absolute bottom-5 left-5">

                    <h3 className="text-2xl font-bold text-white drop-shadow-lg">

                      {d.name}

                    </h3>

                  </div>

                </div>


              </motion.div>

            </SwiperSlide>

          ))}

        </Swiper>

      </div>

    </section>
  );
}