from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import joblib
import os
import uvicorn

app = FastAPI(title="Diabetes Prediction API")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Define request body model
class PatientData(BaseModel):
    Pregnancies: int
    Glucose: float
    BloodPressure: float
    SkinThickness: float
    Insulin: float
    BMI: float
    DiabetesPedigreeFunction: float
    Age: int

# Load model
model_path = os.path.join(os.path.dirname(__file__), '..', 'model.pkl')
if os.path.exists(model_path):
    model = joblib.load(model_path)
else:
    model = None

@app.get("/")
def read_root():
    return {"message": "Welcome to the Diabetes Prediction API. Use /predict for predictions."}

@app.post("/predict")
def predict(data: PatientData):
    if model is None:
        raise HTTPException(status_code=500, detail="Model file not found. Please train the model first.")
    
    # Prepare data for prediction
    features = [
        data.Pregnancies, data.Glucose, data.BloodPressure, 
        data.SkinThickness, data.Insulin, data.BMI, 
        data.DiabetesPedigreeFunction, data.Age
    ]
    
    # Make prediction
    prediction = model.predict([features])[0]
    result = "Diabetic" if prediction == 1 else "Not Diabetic"
    
    return {"prediction": result}

if __name__ == "__main__":
    uvicorn.run(app, host="127.0.0.1", port=8000)
