import joblib
from preprocess import preprocess_input
model = joblib.load("models/insurance_model.pkl")
def predict(data):
    processed_data = preprocess_input(data)
    prediction = model.predict(processed_data)
    return float(prediction[0])
