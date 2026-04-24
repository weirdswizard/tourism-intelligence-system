import pandas as pd
from sklearn.linear_model import LinearRegression
import os

BASE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(BASE, "data", "final_ml_tourism_dataset.csv")

df = pd.read_csv(DATA)

month_map = {
    "Jan":1,"Feb":2,"Mar":3,"Apr":4,"May":5,"Jun":6,
    "Jul":7,"Aug":8,"Sep":9,"Oct":10,"Nov":11,"Dec":12
}

df["month_num"] = df["Month"].map(month_map)

models = {}

# Train per (country, city)
for (country, city) in df[["Country","City"]].drop_duplicates().values:
    sub = df[(df["Country"]==country) & (df["City"]==city)]
    X = sub[["month_num"]]
    y = sub["Tourism_Index"]

    model = LinearRegression()
    model.fit(X, y)

    models[(country, city)] = model


def predict(month):
    m = month_map[month]
    result = {}

    for (country, city), model in models.items():
        pred = model.predict([[m]])[0]

        level = "High" if pred > 70 else "Medium" if pred > 40 else "Low"

        if country not in result:
            result[country] = []

        result[country].append({
            "city": city,
            "tourism_index": float(pred),
            "demand_level": level
        })

    return result