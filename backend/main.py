from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from model import df
import math

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# =========================
# ROOT ENDPOINT
# =========================
@app.get("/")
def root():
    return {
        "message": "Tourism Demand Forecasting API is running",
        "endpoints": ["/demand?month=jan", "/recommendations?month=jan"]
    }

# =========================
# DEBUG ENDPOINT
# =========================
@app.get("/debug")
def debug_info():
    """Debug endpoint to check dataframe state"""
    return {
        "total_rows": len(df),
        "columns": df.columns.tolist(),
        "unique_months": sorted(df["month_num"].unique().tolist()),
        "unique_countries": df["country"].unique().tolist(),
        "sample_data": df[["country", "state", "month_num", "latitude", "longitude", "predicted"]].head(3).to_dict(orient="records"),
        "predicted_range": {
            "min": float(df["predicted"].min()),
            "max": float(df["predicted"].max())
        }
    }

# =========================
# DEMAND API
# =========================
@app.get("/demand")
def demand(month: str):
    import numpy as np

    # 🔥 CLEAN DATA (prevents JSON crash)
    clean_df = df.replace([np.inf, -np.inf], np.nan).dropna()

    # 🔥 IGNORE MONTH FILTER TEMPORARILY (FOR DEBUG)
    filtered = clean_df.copy()

    result = {}

    for row in filtered.to_dict(orient="records"):
        country = str(row.get("country", "Unknown"))
        lat = float(row.get("latitude", 0))
        lng = float(row.get("longitude", 0))
        tourism = float(row.get("predicted", 50))

        if lat == 0 or lng == 0:
            continue

        if country not in result:
            result[country] = []

        result[country].append({
            "city": str(row.get("state", "Unknown")),
            "lat": lat,
            "lng": lng,
            "tourism_index": tourism
        })

    return result
# =========================
# RECOMMENDATIONS
# =========================
@app.get("/recommendations")
def recommendations(month: str):
    month_map = {
        "jan":1,"feb":2,"mar":3,"apr":4,"may":5,"jun":6,
        "jul":7,"aug":8,"sep":9,"oct":10,"nov":11,"dec":12
    }

    month_num = month_map.get(month.strip()[:3].lower())

    filtered = df[df["month_num"] == month_num]

    predictions = []

    for row in filtered.to_dict(orient="records"):
        val = row.get("predicted", 0)

        if val is None or isinstance(val, float) and (math.isnan(val) or math.isinf(val)):
            val = 0

        predictions.append({
            "country": row["country"],
            "city": row["state"],
            "score": float(val)
        })

    return sorted(predictions, key=lambda x: x["score"], reverse=True)[:2]