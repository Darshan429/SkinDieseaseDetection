import React from "react";
import { Stethoscope, User } from "lucide-react"; // for icons

const MOCK_MODE = true;

const LandingView = ({ onRoleSelect }) => {
  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-8 md:p-12">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Skin Disease Detection
          </h1>
          <p className="text-xl text-gray-600">
            AI-powered diagnostic assistance for skin conditions
          </p>
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 text-center mb-6">
            Who are you?
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <button
            onClick={() => onRoleSelect('doctor')}
            className="group flex flex-col items-center justify-center p-8 bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            <Stethoscope className="w-16 h-16 mb-4" />
            <span className="text-2xl font-bold">Doctor</span>
            <span className="text-sm mt-2 opacity-90">Professional diagnosis tools</span>
          </button>

          <button
            onClick={() => onRoleSelect('patient')}
            className="group flex flex-col items-center justify-center p-8 bg-gradient-to-br from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            <User className="w-16 h-16 mb-4" />
            <span className="text-2xl font-bold">Patient / Normal User</span>
            <span className="text-sm mt-2 opacity-90">Get instant results</span>
          </button>
        </div>

        {MOCK_MODE && (
          <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm text-yellow-800 text-center">
              <strong>Mock Mode Active</strong> - Using simulated predictions
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
export default LandingView;
