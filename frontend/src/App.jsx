import React, { useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Thermometer, User, Droplets, Ruler, Calendar, Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

const App = () => {
  const [formData, setFormData] = useState({
    Pregnancies: 0,
    Glucose: 120,
    BloodPressure: 70,
    SkinThickness: 20,
    Insulin: 85,
    BMI: 28.0,
    DiabetesPedigreeFunction: 0.5,
    Age: 35
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const fields = [
    { name: 'Pregnancies', icon: User, label: 'Pregnancies', type: 'number' },
    { name: 'Glucose', icon: Droplets, label: 'Glucose (mg/dL)', type: 'number' },
    { name: 'BloodPressure', icon: Thermometer, label: 'Blood Pressure (mm Hg)', type: 'number' },
    { name: 'SkinThickness', icon: Activity, label: 'Skin Thickness (mm)', type: 'number' },
    { name: 'Insulin', icon: Droplets, label: 'Insulin (mu U/ml)', type: 'number' },
    { name: 'BMI', icon: Ruler, label: 'BMI (kg/m²)', type: 'number', step: '0.1' },
    { name: 'DiabetesPedigreeFunction', icon: Send, label: 'Pedigree Function', type: 'number', step: '0.01' },
    { name: 'Age', icon: Calendar, label: 'Age (Years)', type: 'number' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: parseFloat(value) || 0
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await axios.post('http://127.0.0.1:8000/predict', formData);
      setResult(response.data.prediction);
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to connect to the prediction server. Make sure the backend is running at http://127.0.0.1:8000');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-card"
    >
      <header>
        <h1>Diabetes Prediction</h1>
        <p className="subtitle">Advanced Health Analysis Dashboard</p>
      </header>

      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          {fields.map((field) => (
            <div key={field.name} className="input-group">
              <label>
                <field.icon size={14} style={{ marginRight: '6px', color: '#0ea5e9' }} />
                {field.label}
              </label>
              <input
                type={field.type}
                name={field.name}
                value={formData[field.name]}
                onChange={handleInputChange}
                step={field.step || '1'}
                required
              />
            </div>
          ))}
        </div>

        <button type="submit" disabled={loading}>
          {loading ? (
            <><Loader2 className="loader" /> Analyzing...</>
          ) : (
            <><Send size={18} /> Get Prediction</>
          )}
        </button>
      </form>

      <AnimatePresence>
        {result && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`result-container ${result === 'Diabetic' ? 'result-diabetic' : 'result-not-diabetic'}`}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
              {result === 'Diabetic' ? <AlertCircle size={24} /> : <CheckCircle2 size={24} />}
              <span style={{ fontSize: '1.25rem', fontWeight: 600 }}>
                Result: {result}
              </span>
            </div>
          </motion.div>
        )}

        {error && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="result-container result-diabetic"
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
              <AlertCircle size={24} />
              <span>{error}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default App;
