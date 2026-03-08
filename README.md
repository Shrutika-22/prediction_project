# Diabetes Prediction ML Project

This project predicts the onset of diabetes based on diagnostic measures from the Pima Indians Diabetes dataset.

## Features
- Complete machine learning pipeline (Data cleaning, training, and evaluation).
- REST API serving predictions using FastAPI.
- Robust structure for production-ready deployment.

## Project Structure
```
diabetes-ml-project/
│
├── data/
│   └── diabetes.csv
│
├── model/
│   └── train_model.py
│
├── api/
│   └── main.py
│
├── model.pkl
├── requirements.txt
└── README.md
```

## Setup Instructions

### 1. Install Dependencies
Ensure you have Python installed, then run:
```bash
pip install -r requirements.txt
```

### 2. Train the Model
To train the model and generate `model.pkl`, run:
```bash
python model/train_model.py
```

### 3. Start the API Server
Run the FastAPI server using uvicorn:
```bash
uvicorn api.main:app --reload
```

### 4. Start the Frontend (React)
Open a separate terminal and run:
```bash
cd frontend
npm run dev
```
The application will be available at `http://localhost:5173`.

## API Usage

### Endpoint: `POST /predict`
Submit patient data in JSON format to get a diabetes prediction.

**Example Request:**
```json
{
  "Pregnancies": 2,
  "Glucose": 120,
  "BloodPressure": 70,
  "SkinThickness": 20,
  "Insulin": 85,
  "BMI": 28.0,
  "DiabetesPedigreeFunction": 0.5,
  "Age": 35
}
```

**Example Response:**
```json
{
  "prediction": "Not Diabetic"
}
```
