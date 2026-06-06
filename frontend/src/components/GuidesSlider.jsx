import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { useNavigate } from "react-router-dom";

const GuidesSlider = () => {
  const navigate = useNavigate();

  const guides = [
    {
      title: "Europe Guide",
      slug: "europe",
      desc: "Castles, cities & culture",
      image:
        "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1",
      tag: "Trending",
    },
    {
      title: "Asia Guide",
      slug: "asia",
      desc: "Temples, food & heritage",
      image:
        "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
      tag: "Popular",
    },
    {
      title: "Beach Guide",
      slug: "beach",
      desc: "Sun, sand & relaxation",
      image:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
      tag: "Hot",
    },
    {
      title: "Adventure Guide",
      slug: "adventure",
      desc: "Mountains & thrill",
      image:
        "https://images.unsplash.com/photo-1469474968028-56623f02e42e",
      tag: "New",
    },
  ];

  return (
    <section className="py-14 md:py-20 px-4 md:px-10 bg-gradient-to-b from-blue-50 via-white to-blue-50">

      {/* TITLE */}
      <h2 className="text-3xl md:text-5xl font-extrabold text-slate-800 mb-10 max-w-7xl mx-auto">
        ✈️ Explore Expert Travel Guides
      </h2>

      <div className="max-w-7xl mx-auto">
        <Swiper
          spaceBetween={18}
          grabCursor={true}
          breakpoints={{
            0: { slidesPerView: 1.1 },
            480: { slidesPerView: 1.3 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 4 },
          }}
        >
          {guides.map((guide, i) => (
            <SwiperSlide key={i}>
              <div
                onClick={() => navigate(`/guide/${guide.slug}`)}
                className="relative group rounded-3xl overflow-hidden shadow-lg cursor-pointer transform hover:scale-[1.02] transition duration-300"
              >

                {/* IMAGE */}
                <img
                  src={guide.image}
                  alt={guide.title}
                  className="h-64 md:h-72 w-full object-cover group-hover:scale-110 transition duration-700"
                />

                {/* DARK OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>

                {/* TAG */}
                <div className="absolute top-4 left-4">
                  <span className="bg-white text-black text-xs font-bold px-3 py-1 rounded-full shadow">
                    {guide.tag}
                  </span>
                </div>

                {/* CONTENT */}
                <div className="absolute bottom-0 p-5 md:p-6 text-white">

                  <h3 className="text-xl md:text-2xl font-bold">
                    {guide.title}
                  </h3>

                  <p className="text-sm text-gray-200 mt-1">
                    {guide.desc}
                  </p>

                  {/* BUTTON */}
                  <button
                    onClick={() => navigate(`/guide/${guide.slug}`)}
                    className="mt-4 px-4 py-2 bg-white text-black rounded-full text-sm font-semibold hover:bg-blue-500 hover:text-white transition"
                  >
                    Explore Now →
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

export default GuidesSlider;