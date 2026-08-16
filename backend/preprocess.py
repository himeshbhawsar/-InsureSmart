import joblib
import pandas as pd
scaler = joblib.load("models/scaler.pkl")
FEATURE_COLUMNS = [
    "age",
    "is_female",
    "bmi",
    "children",
    "is_smoker",
    "region_northwest",
    "region_southeast",
    "region_southwest",
    "bmi_category_Normal",
    "bmi_category_Overweight",
    "bmi_category_Obese"
]
def preprocess_input(data):
    df = pd.DataFrame([data])
    df["is_female"] = df["sex"].map({
        "male": 0,
        "female": 1
    })
    df["is_smoker"] = df["smoker"].map({
        "no": 0,
        "yes": 1
    })
    df.drop(columns=["sex", "smoker"], inplace=True)
    df["region_northwest"] = (df["region"] == "northwest").astype(int)
    df["region_southeast"] = (df["region"] == "southeast").astype(int)
    df["region_southwest"] = (df["region"] == "southwest").astype(int)
    df.drop(columns=["region"], inplace=True)
    df["bmi_category"] = pd.cut(
        df["bmi"],
        bins=[0, 18.5, 24.9, 29.9, float("inf")],
        labels=["Underweight", "Normal", "Overweight", "Obese"]
    )
    df["bmi_category_Normal"] = (df["bmi_category"] == "Normal").astype(int)
    df["bmi_category_Overweight"] = (df["bmi_category"] == "Overweight").astype(int)
    df["bmi_category_Obese"] = (df["bmi_category"] == "Obese").astype(int)
    df.drop(columns=["bmi_category"], inplace=True)
    numerical_cols = ["age", "bmi", "children"]
    df[numerical_cols] = scaler.transform(df[numerical_cols])
    df = df[FEATURE_COLUMNS]
    return df
