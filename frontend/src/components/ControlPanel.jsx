import { useState } from "react";

const months = [
  "Jan","Feb","Mar","Apr","May","Jun",
  "Jul","Aug","Sep","Oct","Nov","Dec"
];

function ControlPanel({ setMonth, onShowRecommendations }) {
  const [index, setIndex] = useState(0);

  const handleChange = (e) => {
    const i = Number(e.target.value);
    setIndex(i);
    setMonth(months[i]);
  };

  return (
    <div>
      <h2>📅 Select Month</h2>

      <input
        type="range"
        min="0"
        max="11"
        value={index}
        onChange={handleChange}
        style={{ width: "100%" }}
      />

      <h3 style={{ color: "#00ffc3" }}>
        {months[index]}
      </h3>

      <button
        onClick={onShowRecommendations}
        style={{
          marginTop: "15px",
          padding: "10px",
          width: "100%",
          background: "#00ffc3",
          border: "none",
          color: "black",
          cursor: "pointer"
        }}
      >
        Show Recommendations
      </button>
    </div>
  );
}

export default ControlPanel;