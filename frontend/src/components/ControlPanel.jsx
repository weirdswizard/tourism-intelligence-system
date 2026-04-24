import { useState } from "react";

const months = [
  "Jan","Feb","Mar","Apr","May","Jun",
  "Jul","Aug","Sep","Oct","Nov","Dec"
];

function ControlPanel({ setMonth, setShowRec }) {
  const [index, setIndex] = useState(0);

  const handleChange = (e) => {
    const newIndex = Number(e.target.value);
    setIndex(newIndex);

    // 🔥 debounce update
    setTimeout(() => {
      setMonth(months[newIndex]);
    }, 300);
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
      />

      <h3>{months[index]}</h3>

      <button onClick={() => setShowRec(true)}>
        Show Recommendations
      </button>
    </div>
  );
}

export default ControlPanel;