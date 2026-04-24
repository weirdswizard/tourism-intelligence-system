import { useEffect, useState } from "react";
import { fetchRecommendations } from "../services/api";

function RecommendationPanel({ month, show }) {
  const [places, setPlaces] = useState([]);

  useEffect(() => {
    if (!show) return;

    fetchRecommendations(month).then(setPlaces);
  }, [month, show]);

  if (!show) return null;

  return (
    <div style={{ marginTop: "20px", color: "white" }}>
      <h2>🔥 Top 2 Places</h2>

      {places.map((p, i) => (
        <p key={i}>
          {p.country} - {p.city}
        </p>
      ))}
    </div>
  );
}

export default RecommendationPanel;