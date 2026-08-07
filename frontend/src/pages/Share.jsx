
import { useParams } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";

export default function Share() {
  const { id } = useParams();
  const [trip, setTrip] = useState(null);

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/api/trip/${id}`)
      .then((res) => setTrip(res.data));
  }, []);

  if (!trip) return <p>Loading...</p>;

  return <pre>{JSON.stringify(trip.itinerary, null, 2)}</pre>;
}