import axios from "axios";
import polyline from "@mapbox/polyline";

const isValidCoord = (lat, lng) => {
  return (
    !isNaN(lat) &&
    !isNaN(lng) &&
    lat >= -90 &&
    lat <= 90 &&
    lng >= -180 &&
    lng <= 180
  );
};

const getDistance = (lat1, lng1, lat2, lng2) => {
  const R = 6371;

  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;

  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

export const getRoute = async (req, res) => {
  try {
    const { start, end } = req.query;

    if (!start || !end) {
      return res.status(400).json({
        error: "Start & End required",
      });
    }

    const [startLat, startLng] = start.split(",").map(Number);
    const [endLat, endLng] = end.split(",").map(Number);

    if (!isValidCoord(startLat, startLng)) {
      return res.status(400).json({
        error: "Invalid start coordinates",
      });
    }

    if (!isValidCoord(endLat, endLng)) {
      return res.status(400).json({
        error: "Invalid end coordinates",
      });
    }

    const distanceCheck = getDistance(
      startLat,
      startLng,
      endLat,
      endLng
    );

    if (distanceCheck > 800) {
      return res.json({
        routes: [],
      });
    }

    const response = await axios.post(
      "https://api.openrouteservice.org/v2/directions/driving-car",
      {
        coordinates: [
          [startLng, startLat],
          [endLng, endLat],
        ],
      },
      {
        headers: {
          Authorization: process.env.ORS_API_KEY,
          "Content-Type": "application/json",
        },
      }
    );

    const route = response.data.routes[0];

    const coordinates = polyline.decode(route.geometry);

    res.json({
      routes: [
        {
          geometry: {
            coordinates: coordinates.map(([lat, lng]) => [lng, lat]),
          },
          summary: {
            distance: route.summary.distance,
            duration: route.summary.duration,
          },
        },
      ],
    });
  } catch (err) {
    console.log(
      "FULL ROUTE ERROR:",
      err.response?.data || err.message
    );

    res.status(500).json({
      error: "Route fetch failed",
    });
  }
};