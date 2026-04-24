import GlobeGL from "react-globe.gl";
import { useEffect, useState } from "react";
import { fetchDemand } from "../services/api";

// 🌍 FIXED COUNTRY COORDINATES (CENTER POINTS)
const countryCoords = {
  India: { lat: 20.5937, lng: 78.9629 },
  China: { lat: 35.8617, lng: 104.1954 },
  France: { lat: 46.2276, lng: 2.2137 },
  Spain: { lat: 40.4637, lng: -3.7492 },
  Japan: { lat: 36.2048, lng: 138.2529 }
};

function Globe({ month }) {
  const [points, setPoints] = useState([]);

  useEffect(() => {
    if (!month) return;

    fetchDemand(month)
      .then((data) => {
        let pts = [];

        Object.keys(data).forEach((country) => {
          if (!countryCoords[country]) return;

          data[country].forEach((city) => {
            pts.push({
              lat: countryCoords[country].lat + (Math.random() - 0.5) * 5,
              lng: countryCoords[country].lng + (Math.random() - 0.5) * 5,

              color:
                city.tourism_index > 70
                  ? "rgba(255,0,0,0.7)"   // 🔴 High
                  : city.tourism_index > 40
                  ? "rgba(255,200,0,0.7)" // 🟡 Medium
                  : "rgba(0,255,150,0.7)" // 🟢 Low
            });
          });
        });

        console.log("POINTS:", pts); // 🔥 DEBUG

        setPoints(pts);
      })
      .catch((err) => {
        console.error("API ERROR:", err);
        setPoints([]);
      });
  }, [month]);

  return (
    <GlobeGL
      width={window.innerWidth * 0.7}
      height={window.innerHeight}
      globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
      backgroundColor="black"

      pointsData={points}
      pointLat="lat"
      pointLng="lng"
      pointColor="color"
      pointAltitude={0}
      pointRadius={0.5}
    />
  );
}

export default Globe;