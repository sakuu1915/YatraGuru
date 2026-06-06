import { Marker } from "react-leaflet";
import L from "leaflet";
import { useEffect, useState } from "react";

const carIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/743/743922.png",
  iconSize: [40, 40],
});

export default function AnimatedCar({ route }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!route.length) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % route.length);
    }, 500);

    return () => clearInterval(interval);
  }, [route]);

  if (!route.length) return null;

  return <Marker position={route[index]} icon={carIcon} />;
}