import React, { useState, useEffect } from "react";
import ImageUploadZone from "../components/ImageUploadZone";
import PredictionTable from "../components/PredictionTable";
import { MOCK_PREDICTIONS } from "../MockData";
import PredictionCard from "../components/PredictionCard";




const MOCK_MODE = import.meta.env.VITE_MOCK_MODE === "true";


const DoctorDashboard = ({ doctorId, onLogout }) => {
  const [predictions, setPredictions] = useState([]);
  const [currentPrediction, setCurrentPrediction] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (MOCK_MODE) {
      setPredictions(MOCK_PREDICTIONS);
    } else {
      fetchPredictions();
    }
  }, []);

  const fetchPredictions = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/predictions?doctor_id=${doctorId}`);
      if (response.ok) {
        const data = await response.json();
        setPredictions(data.predictions || []);
      }
    } catch (err) {
      console.error('Failed to fetch predictions:', err);
    }
  };

  const handlePredict = async (imageFile) => {
    setIsLoading(true);
    setError(null);

    try {
      if (MOCK_MODE) {
        await new Promise(resolve => setTimeout(resolve, 1500));
        setCurrentPrediction(MOCK_PREDICTIONS[0]);
        setIsLoading(false);
        return;
      }

      const formData = new FormData();
      formData.append('image', imageFile);
      formData.append('doctor_id', doctorId);

      const response = await fetch(`${API_BASE_URL}/api/predict`, {
        method: 'POST',
        body: formData
      });

      if (!response.ok) {
        throw new Error('Prediction failed');
      }

      const data = await response.json();
      setCurrentPrediction(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

 const handleSavePrediction = async () => {
  if (!currentPrediction) return;

  try {
    if (MOCK_MODE) {
      // ✅ Create a new unique object so key IDs don't duplicate
      const newPrediction = {
        ...currentPrediction,
        id: Date.now(), // unique timestamp-based ID
        date: new Date().toISOString().split("T")[0] // optional: update save date
      };

      setPredictions([newPrediction, ...predictions]);
      alert("Prediction saved successfully!");
      return;
    }

    // ✅ Real backend mode
    const response = await fetch(`${API_BASE_URL}/api/save_prediction`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        doctor_id: doctorId,
        prediction: currentPrediction
      })
    });

    if (response.ok) {
      await fetchPredictions();
      alert("Prediction saved successfully!");
    } else {
      alert("Failed to save prediction");
    }
  } catch (err) {
    alert("Failed to save prediction");
    console.error("Save prediction error:", err);
  }
};


  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 mb-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-900">Doctor Dashboard</h1>
            <button
              onClick={onLogout}
              className="px-4 py-2 text-gray-600 hover:text-gray-900 font-medium"
            >
              Logout
            </button>
          </div>

          <ImageUploadZone onPredict={handlePredict} isLoading={isLoading} />

          {error && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start">
              <AlertCircle className="w-5 h-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
              <p className="text-red-800">{error}</p>
            </div>
          )}

          {currentPrediction && (
            <PredictionCard
              prediction={currentPrediction}
              onSave={handleSavePrediction}
              showSaveButton={true}
            />
          )}
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Predictions</h2>
          <PredictionTable predictions={predictions} />
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;