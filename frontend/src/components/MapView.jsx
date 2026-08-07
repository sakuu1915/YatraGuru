import { useEffect, useState, useMemo, useRef } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

/* ICONS FIX */
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

const placeIcon = new L.Icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const routeColors = ["#2563eb", "#16a34a", "#dc2626", "#ca8a04", "#9333ea"];

const carIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/744/744465.png",
  iconSize: [35, 35],
});

/* VALID FILTER */
const isValidLocation = (loc) =>
  loc &&
  typeof loc.lat === "number" &&
  typeof loc.lng === "number" &&
  !isNaN(loc.lat) &&
  !isNaN(loc.lng);
/* AUTO FIT */
function FitBounds({ locations }) {
  const map = useMap();

  useEffect(() => {
    if (!locations.length) return;

    const bounds = locations.map((l) => [l.lat, l.lng]);
    map.fitBounds(bounds, { padding: [50, 50] });
  }, [locations, map]);

  return null;
}

/* MOVING CAR */
const MovingCar = ({ path = [] }) => {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (!path || path.length === 0) return;

    const id = setInterval(() => {
      setI((prev) => (prev + 1) % path.length);
    }, 400);

    return () => clearInterval(id);
  }, [path]);

  if (!path || path.length === 0) return null;

  const position = path[i];

  if (
    !position ||
    !Array.isArray(position) ||
    position.length < 2 ||
    isNaN(position[0]) ||
    isNaN(position[1])
  ) {
    return null;
  }

  return <Marker position={position} icon={carIcon} />;
};

/* MAIN */
const MapView = ({ locations = [] }) => {
  const [routes, setRoutes] = useState([]);

  const safeLocations = useMemo(
    () => locations.filter(isValidLocation),
    [locations],
  );

  const totalDistance = routes.reduce(
  (sum, r) => sum + Number(r.distance),
  0
);

const totalDuration = routes.reduce(
  (sum, r) => sum + Number(r.duration),
  0
);

  /* 🚗 FETCH ROUTES ONLY ONCE */
  useEffect(() => {
    if (safeLocations.length < 2) {
      setRoutes([]);
      return;
    }

    const fetchRoutes = async () => {
      let result = [];

      for (let i = 0; i < safeLocations.length - 1; i++) {
        const start = `${safeLocations[i].lat},${safeLocations[i].lng}`;
        const end = `${safeLocations[i + 1].lat},${safeLocations[i + 1].lng}`;

        try {
          const res = await fetch(
            `${import.meta.env.VITE_API_URL}/api/route?start=${start}&end=${end}`,
          );

          if (!res.ok) continue;

          const data = await res.json();

          console.log("Route API:", data);

          if (!data.routes || data.routes.length === 0) {
            continue;
          }

          const route = data.routes[0];

          let decoded = [];

          // OpenRouteService GeoJSON
          if (route.geometry?.coordinates) {
            decoded = route.geometry.coordinates.map(([lng, lat]) => [
              lat,
              lng,
            ]);
          }

          result.push({
            coords: decoded,
            distance: (route.summary.distance / 1000).toFixed(1),
            duration: Math.round(route.summary.duration / 60),
          });
        } catch (err) {
          console.log("Route Error:", err);
        }
      }

      setRoutes(result);
    };

    fetchRoutes();
  }, [safeLocations]);

  if (!safeLocations.length)
    return <div className="text-center p-5">🗺 Loading map...</div>;

  

  return (
    <div className="rounded-xl overflow-hidden shadow">
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4 rounded-xl mb-4">
        🌍 Smart Route Visualization Enabled
        <MapContainer
          center={[safeLocations[0].lat, safeLocations[0].lng]}
          zoom={6}
          style={{ height: "400px", width: "100%" }}
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

          <FitBounds locations={safeLocations} />

          {safeLocations.map((loc, i) => (
            <Marker key={i} position={[loc.lat, loc.lng]} icon={placeIcon}>
              <Popup>
                <div>
                  {i === 0 && "📍 Start"}
                  {i === safeLocations.length - 1 && "🏁 Destination"}
                  <b>
                    {i + 1}. {loc.name}
                  </b>
                </div>
              </Popup>
            </Marker>
          ))}

          {routes.map((r, i) => (
            <Polyline
              key={i}
              positions={r.coords}
              pathOptions={{
                color: routeColors[i % routeColors.length],
                weight: 6,
              }}
            />
          ))}

          {routes.length > 0 && <MovingCar path={routes[0].coords} />}
        </MapContainer>
        {/* ROUTE INFO */}
        <div className="bg-white p-3">

          <div className="bg-blue-50 p-4 rounded-lg mb-4 shadow">
          <h3 className="font-bold text-lg mb-2">
            Trip Summary
          </h3>

          <p>
            🚗 Total Distance: {totalDistance.toFixed(1)} km
          </p>

          <p>
            ⏱ Total Duration: {totalDuration} min
          </p>
        </div>
          {routes.map((r, i) => (
            <div className="bg-gray-50 rounded-lg p-3 mb-2 shadow">
  <div className="font-semibold">
    Route {i + 1}
  </div>

  <div>
    🚗 Distance: {r.distance} km
  </div>

  <div>
    ⏱ Duration: {r.duration} min
  </div>
</div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MapView;
