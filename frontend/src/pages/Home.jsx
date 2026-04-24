import { useState } from "react";
import Globe from "../components/Globe";
import ControlPanel from "../components/ControlPanel";
import Recommendation from "../components/Recommendation";

function Home() {
  const [month, setMonth] = useState("Jan");
  const [showRec, setShowRec] = useState(false);

  return (
    <div style={{
      display: "flex",
      height: "100vh",
      width: "100vw",
      background: "black",
      color: "white"
    }}>
      
      {/* 🌍 LEFT: GLOBE */}
      <div style={{ flex: 2 }}>
        <Globe month={month} />
      </div>

      {/* 📊 RIGHT: PANEL */}
      <div style={{
        width: "350px",
        padding: "20px",
        background: "#111"
      }}>
        
        <ControlPanel
          month={month}
          setMonth={setMonth}
          onShowRecommendations={() => setShowRec(true)}
        />

        {showRec && <Recommendation month={month} />}
      </div>
    </div>
  );
}

export default Home;