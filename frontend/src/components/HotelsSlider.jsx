import { Swiper, SwiperSlide } from "swiper/react";
import {
  Navigation,
  Pagination,
  Autoplay,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import {
  FaMapMarkerAlt,
  FaStar,
  FaWifi,
  FaSwimmingPool,
  FaUtensils,
  FaArrowRight,
} from "react-icons/fa";

const HotelsSlider = () => {
  const hotels = [
  {
    name: "Taj Lake Palace",
    location: "Udaipur, Rajasthan",
    rating: 4.9,
    price: "₹18,500",

    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1400&auto=format&fit=crop",

    bookingUrl: `https://www.google.com/search?q=${encodeURIComponent(
      "Taj Lake Palace Udaipur booking"
    )}`,
  },

  {
    name: "The Oberoi",
    location: "Mumbai, Maharashtra",
    rating: 4.8,
    price: "₹14,200",

    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1400&auto=format&fit=crop",

    bookingUrl: `https://www.google.com/search?q=${encodeURIComponent(
      "The Oberoi Mumbai booking"
    )}`,
  },

  {
    name: "Leela Palace",
    location: "New Delhi",
    rating: 4.7,
    price: "₹12,800",

    image:
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=1400&auto=format&fit=crop",

    bookingUrl: `https://www.google.com/search?q=${encodeURIComponent(
      "Leela Palace New Delhi booking"
    )}`,
  },

  {
    name: "ITC Grand Goa",
    location: "Goa",
    rating: 4.8,
    price: "₹11,500",

    image:
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1400&auto=format&fit=crop",

    bookingUrl: `https://www.google.com/search?q=${encodeURIComponent(
      "ITC Grand Goa booking"
    )}`,
  },
];
  /* =========================
     BOOK NOW
  ========================== */

  const handleBooking = (url) => {
    window.open(url, "_blank");
  };

  /* =========================
     EXPLORE MORE
  ========================== */

  const handleExplore = () => {
    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: "smooth",
    });
  };

  return (
    <section className="py-14 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-10 bg-gradient-to-b from-slate-50 to-white overflow-hidden">

      {/* HEADER */}

      <div className="max-w-7xl mx-auto mb-10">

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

          <div>

            <p className="text-indigo-600 font-bold uppercase tracking-[4px] text-sm">
              Premium Stay
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-800 mt-3 leading-tight">
              Luxury Hotels
            </h2>

            <p className="text-slate-500 mt-4 max-w-2xl text-sm sm:text-base leading-7">
              Discover world-class luxury hotels
              with premium facilities and
              unforgettable experiences around
              the globe.
            </p>

          </div>

          {/* EXPLORE BUTTON */}

          <button
            onClick={handleExplore}
            className="w-full sm:w-fit bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-7 py-4 rounded-2xl font-semibold shadow-lg hover:scale-105 transition-all duration-300"
          >
            Explore More
          </button>

        </div>

      </div>

      {/* SLIDER */}

      <div className="max-w-7xl mx-auto">

        <Swiper
          modules={[
            Navigation,
            Pagination,
            Autoplay,
          ]}
          spaceBetween={24}
          navigation
          pagination={{
            clickable: true,
          }}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },

            640: {
              slidesPerView: 1.2,
            },

            768: {
              slidesPerView: 2,
            },

            1200: {
              slidesPerView: 3,
            },
          }}
        >

          {hotels.map((hotel, i) => (

            <SwiperSlide key={i}>

              <div className="group bg-white rounded-[32px] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border border-slate-100 h-full flex flex-col">

                {/* IMAGE */}

                <div className="relative h-60 sm:h-72 overflow-hidden">

                  <img
                    src={hotel.image}
                    alt={hotel.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                  />

                  {/* OVERLAY */}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* PRICE */}

                  <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-xl px-4 py-2 rounded-2xl border border-white/20">

                    <p className="text-xs text-white/80">
                      Starting From
                    </p>

                    <h3 className="text-lg sm:text-xl font-bold text-white">
                      {hotel.price}
                    </h3>

                  </div>

                </div>

                {/* CONTENT */}

                <div className="p-5 sm:p-6 flex flex-col flex-grow">

                  {/* TITLE */}

                  <div className="flex items-start justify-between gap-3">

                    <div>

                      <h3 className="text-xl sm:text-2xl font-bold text-slate-800 line-clamp-1">
                        {hotel.name}
                      </h3>

                      <div className="flex items-center gap-2 mt-2 text-slate-500 text-sm sm:text-base">

                        <FaMapMarkerAlt className="text-indigo-600" />

                        <span>
                          {hotel.location}
                        </span>

                      </div>

                    </div>

                    {/* RATING */}

                    <div className="flex items-center gap-1 bg-yellow-100 text-yellow-700 px-3 py-2 rounded-xl font-semibold text-sm">

                      <FaStar />

                      {hotel.rating}

                    </div>

                  </div>

                  {/* FEATURES */}

                  <div className="flex flex-wrap gap-2 sm:gap-3 mt-6">

                    <div className="flex items-center gap-2 bg-slate-100 px-3 py-2 rounded-xl text-xs sm:text-sm">

                      <FaWifi className="text-indigo-600" />

                      WiFi

                    </div>

                    <div className="flex items-center gap-2 bg-slate-100 px-3 py-2 rounded-xl text-xs sm:text-sm">

                      <FaSwimmingPool className="text-cyan-600" />

                      Pool

                    </div>

                    <div className="flex items-center gap-2 bg-slate-100 px-3 py-2 rounded-xl text-xs sm:text-sm">

                      <FaUtensils className="text-orange-500" />

                      Restaurant

                    </div>

                  </div>

                  {/* BUTTON */}

                  <button
                    onClick={() =>
                      handleBooking(
                        hotel.bookingUrl
                      )
                    }
                    className="mt-7 w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-2xl font-semibold shadow-lg hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2"
                  >

                    Book Now

                    <FaArrowRight />

                  </button>

                </div>

              </div>

            </SwiperSlide>
          ))}

        </Swiper>

      </div>

    </section>
  );
};

export default HotelsSlider;