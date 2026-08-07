import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const GuidePage = () => {
  const { slug } = useParams();

  const [guide, setGuide] = useState(null);
  const [loading, setLoading] = useState(true);

  // NEW: fallback images state (PEXELS)
  const [imageMap, setImageMap] = useState({});

  const PEXELS_KEY = import.meta.env.VITE_PEXELS_API_KEY;

  useEffect(() => {
    const fetchGuide = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/guide-ai/${slug}`
        );

        const data = res.data;
        setGuide(data);

        // FETCH REAL IMAGES FROM PEXELS (for topPlaces)
        if (data?.topPlaces?.length > 0) {
          const map = {};

          await Promise.all(
            data.topPlaces.map(async (place) => {
              const name = typeof place === "object" ? place.name : place;

              try {
                const imgRes = await axios.get(
                  "https://api.pexels.com/v1/search",
                  {
                    headers: {
                      Authorization: PEXELS_KEY,
                    },
                    params: {
                      query: `${name} travel`,
                      per_page: 1,
                    },
                  }
                );

                map[name] =
                  imgRes.data.photos?.[0]?.src?.medium ||
                  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e";
              } catch {
                map[name] =
                  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e";
              }
            })
          );

          setImageMap(map);
        }
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchGuide();
  }, [slug]);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center text-gray-500">
        ✨ AI is generating your travel guide...
      </div>
    );
  }

  if (!guide) {
    return (
      <div className="h-screen flex items-center justify-center text-gray-500">
        Guide not found
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-b from-blue-50 to-white min-h-screen">

      <div className="max-w-6xl mx-auto p-6 space-y-6">

        {/* TITLE */}
        <h1 className="text-4xl font-bold">{guide.title}</h1>

        <p className="text-gray-600">{guide.description}</p>

        {/* AI INFO CARDS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

          <Card icon="🌤️" title="Best Season" value={guide.bestSeason} />
          <Card icon="⏳" title="Ideal Days" value={guide.idealDays} />
          <Card icon="💰" title="Budget" value={guide.budget} />
          <Card icon="🧭" title="Type" value={guide.travelType} />

        </div>

        {/* TOP PLACES */}
        <Section title="📍 Top Places">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">

            {(guide.topPlaces || []).map((p, i) => {
              const name = typeof p === "object" ? p?.name : p;

              return (
                <div key={i} className="bg-white p-4 rounded-xl shadow">

                  <img
                    src={imageMap[name]}
                    className="h-24 w-full object-cover rounded-lg"
                    alt={name}
                  />

                  <h3 className="font-semibold mt-2">{name}</h3>

                </div>
              );
            })}
          </div>
        </Section>

        {/* FOOD */}
        <Section title="🍜 Food to Try">
          <ul className="list-disc ml-5 text-gray-700">
            {(guide.food || []).map((f, i) => (
              <li key={i}>
                {typeof f === "object" ? f?.name : f}
              </li>
            ))}
          </ul>
        </Section>

        {/* ITINERARY */}
        <Section title="🗺️ AI Travel Plan">
          {(guide.itinerary || []).map((day, i) => (
            <div key={i} className="mb-3 bg-blue-50 p-4 rounded-xl">
              <b>Day {i + 1}:</b>{" "}
              {typeof day === "object" ? day?.plan || day?.text : day}
            </div>
          ))}
        </Section>

        {/* TIPS */}
        <Section title="⚠️ Travel Tips">
          <ul className="list-disc ml-5 text-gray-700">
            {(guide.tips || []).map((t, i) => (
              <li key={i}>
                {typeof t === "object" ? t?.text || t?.tip : t}
              </li>
            ))}
          </ul>
        </Section>

      </div>
    </div>
  );
};

/* CARD */
function Card({ icon, title, value }) {
  return (
    <div className="bg-white p-4 rounded-2xl shadow text-center">
      <div className="text-2xl">{icon}</div>
      <h4 className="font-semibold">{title}</h4>
      <p className="text-gray-600 text-sm">
        {typeof value === "object" ? JSON.stringify(value) : value}
      </p>
    </div>
  );
}

/* SECTION */
function Section({ title, children }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow">
      <h2 className="text-xl font-bold mb-4">{title}</h2>
      {children}
    </div>
  );
}

export default GuidePage;