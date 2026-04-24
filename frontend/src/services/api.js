const BASE = "http://127.0.0.1:8000";

export const fetchDemand = async (month) => {
  try {
    const res = await fetch(`${BASE}/demand?month=${month}`);
    return await res.json();
  } catch (err) {
    console.error(err);
    return {};
  }
};

export const fetchRecommendations = async (month) => {
  try {
    const res = await fetch(`${BASE}/recommendations?month=${month}`);
    return await res.json();
  } catch (err) {
    console.error(err);
    return [];
  }
};