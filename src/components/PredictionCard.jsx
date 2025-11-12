import React from "react";
import { CheckCircle } from "lucide-react"; // ✅ <-- Add this


const PredictionCard = ({ prediction, onSave, showSaveButton }) => {
  return (
    <div className="mt-6 bg-gradient-to-br from-white to-blue-50 rounded-xl shadow-lg p-6 border border-blue-100">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">
            {prediction.disease}
          </h3>
          <div className="flex items-center">
            <div className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
              Confidence: {prediction.confidence.toFixed(1)}%
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <h4 className="font-semibold text-gray-900 mb-2">Possible Causes:</h4>
          <ul className="list-disc list-inside space-y-1 text-gray-700">
            {prediction.causes.map((cause, idx) => (
              <li key={idx}>{cause}</li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-gray-900 mb-2">Recommended Treatment:</h4>
          <p className="text-gray-700 leading-relaxed">{prediction.treatment}</p>
        </div>

        <div className="pt-4 border-t border-gray-200">
          <p className="text-sm text-gray-600 italic">
            Note: This is an AI-assisted diagnosis. Please consult with a healthcare professional for proper medical advice.
          </p>
        </div>

        {showSaveButton && onSave && (
          <button
            onClick={onSave}
            className="w-full mt-4 px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-colors flex items-center justify-center"
          >
            <CheckCircle className="w-5 h-5 mr-2" />
            Save to Records
          </button>
        )}
      </div>
    </div>
  );
};

export default PredictionCard;