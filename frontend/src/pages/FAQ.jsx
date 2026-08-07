import { useState, useEffect } from "react";
import axios from "axios";

import {
  FaChevronDown,
  FaQuestionCircle,
  FaRobot,
  FaGlobeAsia,
  FaHotel,
} from "react-icons/fa";

export default function FAQ() {
  const [faqs, setFaqs] = useState([]);
  const [activeIndex, setActiveIndex] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  /* =========================
     FETCH FAQS
  ========================== */

  useEffect(() => {
    fetchFaqs();
  }, []);

  const fetchFaqs = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/faqs`
      );

      setFaqs(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  /* =========================
     TOGGLE FAQ
  ========================== */

  const toggleFAQ = (index) => {
    setActiveIndex(
      activeIndex === index ? null : index
    );
  };

  /* =========================
     LOADING
  ========================== */

  if (loading) {
    return (
      <div className="py-24 flex justify-center bg-gradient-to-b from-slate-50 to-white">
        <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <section className="relative pt-4 pb-20 px-4 sm:px-6 lg:px-10 bg-gradient-to-b from-slate-50 via-white to-indigo-50 overflow-hidden">

      {/* BLUR EFFECT */}

      <div className="absolute top-0 left-0 w-72 h-72 bg-indigo-300 rounded-full blur-3xl opacity-20"></div>

      <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-300 rounded-full blur-3xl opacity-20"></div>

      <div className="max-w-6xl mx-auto relative z-10">

        {/* HEADER */}

        <div className="text-center mb-16">

          <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 px-5 py-2 rounded-full font-semibold text-sm shadow">

            <FaQuestionCircle />

            Travel Support Center

          </div>

          <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-800 mt-6 leading-tight">

            Frequently Asked
            <span className="text-indigo-600">
              {" "}Questions
            </span>

          </h2>

          <p className="text-slate-500 mt-5 max-w-2xl mx-auto leading-8 text-base sm:text-lg">

            Find answers about trip planning,
            AI recommendations, hotel booking,
            payments, and travel features.

          </p>

        </div>

        {/* FAQ LIST */}

        <div className="space-y-5">

          {faqs.map((faq, index) => {

            const isActive =
              activeIndex === index;

            return (

              <div
                key={faq._id}
                className={`bg-white rounded-[30px] shadow-lg border overflow-hidden transition-all duration-300 ${
                  isActive
                    ? "border-indigo-500 shadow-2xl"
                    : "border-slate-100"
                }`}
              >

                {/* QUESTION */}

                <button
                  onClick={() =>
                    toggleFAQ(index)
                  }
                  className="w-full flex items-center justify-between gap-5 p-6 sm:p-8 text-left"
                >

                  <div className="flex items-start gap-4">

                    <div className={`min-w-[55px] h-[55px] rounded-2xl flex items-center justify-center text-xl ${
                      isActive
                        ? "bg-indigo-600 text-white"
                        : "bg-slate-100 text-indigo-600"
                    }`}>

                      <FaQuestionCircle />

                    </div>

                    <div>

                      <h3 className="text-lg sm:text-xl font-bold text-slate-800 leading-7">

                        {faq.question}

                      </h3>

                    </div>

                  </div>

                  {/* ICON */}

                  <div
                    className={`text-indigo-600 text-xl transition-transform duration-300 ${
                      isActive
                        ? "rotate-180"
                        : ""
                    }`}
                  >

                    <FaChevronDown />

                  </div>

                </button>

                {/* ANSWER */}

                <div
                  className={`grid transition-all duration-500 ease-in-out ${
                    isActive
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >

                  <div className="overflow-hidden">

                    <div className="px-6 sm:px-8 pb-8 pl-[88px]">

                      <p className="text-slate-600 leading-8 text-sm sm:text-base">

                        {faq.answer}

                      </p>

                    </div>

                  </div>

                </div>

              </div>
            );
          })}

        </div>
      </div>

    </section>
  );
}