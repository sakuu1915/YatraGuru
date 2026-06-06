import axios from "axios";

export const getHotels = async (req, res) => {
  try {
    let { lat, lng, destination } = req.query;

    /* =========================
       GET COORDINATES
    ========================== */

    if (!lat || !lng) {
      const geoRes = await axios.get(
        "https://api.geoapify.com/v1/geocode/search",
        {
          params: {
            text: destination,
            limit: 1,
            apiKey: process.env.GEOAPIFY_KEY,
          },
        }
      );

      const place = geoRes.data.features?.[0];

      if (!place) {
        return res.json({
          success: true,
          hotels: [],
        });
      }

      lat = place.geometry.coordinates[1];
      lng = place.geometry.coordinates[0];
    }

    /* =========================
       FETCH HOTELS
    ========================== */

    const response = await axios.get(
      "https://api.geoapify.com/v2/places",
      {
        params: {
          categories: "accommodation.hotel",
          filter: `circle:${lng},${lat},10000`,
          limit: 12,
          apiKey: process.env.GEOAPIFY_KEY,
        },
      }
    );

    /* =========================
       CREATE HOTELS ARRAY
    ========================== */

    const hotels = await Promise.all(
      response.data.features.map(
        async (hotel, i) => {
          const props = hotel.properties;

          let image =
            "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop";

          /* =========================
             FETCH DIFFERENT IMAGE
             USING PEXELS
          ========================== */

          try {
            const pexelsRes =
              await axios.get(
                "https://api.pexels.com/v1/search",
                {
                  headers: {
                    Authorization:
                      process.env
                        .PEXELS_API_KEY,
                  },

                  params: {
                    query: `${props.name} hotel`,
                    per_page: 1,
                  },
                }
              );

            const photo =
              pexelsRes.data.photos?.[0];

            if (photo?.src?.large) {
              image = photo.src.large;
            }
          } catch (err) {
            console.log(
              "PEXELS ERROR:",
              err.message
            );
          }

          /* RANDOM PRICE */

          const priceLevels = [
            1800,
            2200,
            2500,
            3000,
            3500,
            4200,
            5000,
            6500,
          ];

          const randomPrice =
            priceLevels[
              Math.floor(
                Math.random() *
                  priceLevels.length
              )
            ];

          return {
            id:
              props.place_id ||
              `hotel-${i}`,

            name:
              props.name ||
              "Unnamed Hotel",

            address:
              props.formatted ||
              destination,

            lat:
              hotel.geometry.coordinates[1],

            lng:
              hotel.geometry.coordinates[0],

            rating: (
              Math.random() * 1.2 +
              3.8
            ).toFixed(1),

            price: randomPrice,

            image,

            bookingLink: `https://www.google.com/search?q=${encodeURIComponent(
              `${props.name} ${destination} booking`
            )}`,
          };
        }
      )
    );

    /* =========================
       SEND RESPONSE
    ========================== */

    res.json({
      success: true,
      hotels,
    });
  } catch (err) {
    console.log(
      "HOTEL ERROR:",
      err.response?.data ||
        err.message
    );

    res.status(500).json({
      success: false,
      hotels: [],
    });
  }
};