from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import csv

app = FastAPI()

# ✅ allow frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

data = {}

# ✅ LOAD CSV
with open("tourism_data.csv", newline='', encoding='utf-8') as f:
    reader = csv.DictReader(f)

    for row in reader:
        month = row["Month"]
        country = row["Country"]

        if month not in data:
            data[month] = {}

        if country not in data[month]:
            data[month][country] = []

        data[month][country].append({
            "city": row["City"],
            "tourism_index": int(row["Tourism_Index"])
        })


# 🔥 DEMAND API
@app.get("/demand")
def get_demand(month: str):
    return data.get(month, {})


# 🔥 RECOMMENDATIONS API
@app.get("/recommendations")
def get_recommendations(month: str):
    result = data.get(month, {})

    top = []
    for country in result:
        for city in result[country]:
            top.append({
                "country": country,
                "city": city["city"],
                "index": city["tourism_index"]
            })

    top = sorted(top, key=lambda x: x["index"], reverse=True)[:5]
    return top