import React, { useState } from "react";
import { useAuth } from "./context/AuthContext";
import LandingView from "./pages/LandingView";
import DoctorLogin from "./pages/DoctorLogin";
import DoctorDashboard from "./pages/DoctorDashboard";
import PatientForm from "./pages/PatientForm";

const App = () => {
  const [currentView, setCurrentView] = useState("landing");
  const { isAuthenticated, login, logout, doctorId, doctorAuth, setDoctorAuth } = useAuth();

  const handleRoleSelection = (role) => {
    if (role === "doctor") setCurrentView("doctor-login");
    else setCurrentView("patient-form");
  };

  const handleDoctorLogin = (isDemoMode = false) => {
    const success = login(doctorAuth.email, doctorAuth.password, isDemoMode);
    if (success) setCurrentView("doctor-dashboard");
  };

  const handleLogout = () => {
    logout();
    setCurrentView("landing");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {currentView === "landing" && <LandingView onRoleSelect={handleRoleSelection} />}
      {currentView === "doctor-login" && (
        <DoctorLogin
          auth={doctorAuth}
          setAuth={setDoctorAuth}
          onLogin={handleDoctorLogin}
          onBack={() => setCurrentView("landing")}
        />
      )}
      {currentView === "doctor-dashboard" && (
        <DoctorDashboard doctorId={doctorId} onLogout={handleLogout} />
      )}
      {currentView === "patient-form" && (
        <PatientForm onBack={() => setCurrentView("landing")} />
      )}
    </div>
  );
};


 export default App;
