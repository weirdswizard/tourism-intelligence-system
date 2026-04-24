import { useEffect, useState, useRef } from "react";
import GlobeGL from "react-globe.gl";
import { fetchDemand } from "../services/api";

function Globe({ month }) {
  const [points, setPoints] = useState([]);
  const globeRef = useRef();

  useEffect(() => {
    const timeout = setTimeout(() => {
      loadData();
    }, 400); // 🔥 debounce

    return () => clearTimeout(timeout);
  }, [month]);

  const loadData = async () => {
    try {
      const data = await fetchDemand(month);

      if (!data) {
        console.warn("⚠️ API failed — keeping old points");
        return; // 🔥 DO NOT CLEAR
      }

      let pts = [];

      Object.entries(data).forEach(([country, cities]) => {
        if (!Array.isArray(cities)) return;

        cities.forEach((city) => {
          const lat = Number(city.lat);
          const lng = Number(city.lng);

          if (isNaN(lat) || isNaN(lng)) return;

          pts.push({
            lat,
            lng,
            size: 0.25,
            color: "rgba(255, 80, 80, 0.7)", // 🔥 semi-transparent circles
          });
        });
      });

      console.log("✅ Points:", pts.length);

      setPoints(pts);

      if (globeRef.current) {
        globeRef.current.pointOfView({ altitude: 2 }, 1000);
      }

    } catch (err) {
      console.error("🔥 Load error:", err);
    }
  };

  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <GlobeGL
        ref={globeRef}
        width={window.innerWidth}
        height={window.innerHeight}
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"

        pointsData={points}
        pointLat="lat"
        pointLng="lng"

        // 🔥 THIS FIXES "STICKS"
        pointAltitude={0}
        pointRadius={0.4}
        pointColor={(p) => p.color}

        pointsMerge={true}

        atmosphereColor="lightskyblue"
        atmosphereAltitude={0.2}
      />
    </div>
  );
}

export default Globe;