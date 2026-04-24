import { useEffect, useState } from "react";
import { fetchRecommendations } from "../services/api";

function Recommendation({ month }) {
  const [data, setData] = useState([]);

  useEffect(() => {
    if (!month) return;

    fetchRecommendations(month)
      .then(res => setData(res.slice(0, 2))) // TOP 2
      .catch(() => setData([]));
  }, [month]);

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>🔥 Top 2 Places</h2>

      {data.length === 0 ? (
        <p>No data</p>
      ) : (
        data.map((d, i) => (
          <div key={i}>
            {d.country} - {d.city}
          </div>
        ))
      )}
    </div>
  );
}

export default Recommendation;