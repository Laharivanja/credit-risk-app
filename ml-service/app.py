from flask import Flask, request, jsonify
import joblib  # if you are loading your trained model
import numpy as np
import pandas as pd

app = Flask(__name__)

@app.route("/")
def home():
    return "✅ ML Service is running!"

@app.route("/predict", methods=["POST"])
def predict():
    data = request.json  # JSON input from Node
    # Example: call your trained model here
    # features = np.array([[data["feature1"], data["feature2"], ...]])
    # prediction = model.predict(features)[0]

    # For now, just mock:
    prediction = "High Risk" if data.get("debt_to_equity", 0) > 1 else "Low Risk"
    
    return jsonify({"prediction": prediction})

if __name__ == "__main__":
    app.run(port=5000, debug=True)
