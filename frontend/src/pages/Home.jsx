import { useState, useEffect } from "react";
import Globe from "../components/Globe";
import ControlPanel from "../components/ControlPanel";
import RecommendationPanel from "../components/Recommendation";
import { fetchDemand } from "../services/api";

function Home() {
  const [month, setMonth] = useState("Jan");
  const [showRec, setShowRec] = useState(false);
  const [points, setPoints] = useState([]);

  // 🔥 Convert API → Globe points
  const convertToPoints = (data) => {
    return Object.values(data)
      .flat()
      .map((place) => ({
        lat: place.lat,
        lng: place.lng,
        size: Math.max(place.tourism_index / 50, 0.5),
        color: "orange",
      }));
  };

  // 🔥 Fetch data whenever month changes
  useEffect(() => {
    const loadData = async () => {
      const res = await fetchDemand(month);

      // 🚨 Handle backend error safely
      if (!res || res.error) {
        console.log("API ERROR:", res);
        setPoints([]);
        return;
      }

      const converted = convertToPoints(res);
      setPoints(converted);
    };

    loadData();
  }, [month]);

  return (
    <div style={{ position: "relative", width: "100%", height: "100vh" }}>
      
      {/* 🌍 FULLSCREEN GLOBE */}
      <Globe points={points} />

      {/* 🎛 SIDE PANEL */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "350px",
          height: "100%",
          background: "rgba(0,0,0,0.85)",
          zIndex: 10,
          overflowY: "auto",
          padding: "20px",
        }}
      >
        <ControlPanel setMonth={setMonth} setShowRec={setShowRec} />
        <RecommendationPanel month={month} show={showRec} />
      </div>
    </div>
  );
}

export default Home;