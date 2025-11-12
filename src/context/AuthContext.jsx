import React, { createContext, useContext, useState, useEffect } from "react";

// 1️⃣ Create the context
const AuthContext = createContext();

// 2️⃣ Auth provider component
export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [doctorId, setDoctorId] = useState(null);
  const [doctorAuth, setDoctorAuth] = useState({ email: "", password: "" });

  // Load existing session from localStorage (for persistence)
  useEffect(() => {
    const storedDoctorId = localStorage.getItem("doctorId");
    if (storedDoctorId) {
      setDoctorId(storedDoctorId);
      setIsAuthenticated(true);
    }
  }, []);

  // Handle login (mock for now)
  const login = (email, password, isDemoMode = false) => {
    if (isDemoMode || (email && password)) {
      const id = isDemoMode ? "demo-doctor-123" : email;
      setDoctorId(id);
      setIsAuthenticated(true);
      localStorage.setItem("doctorId", id);
      return true;
    }
    return false;
  };

  // Handle logout
  const logout = () => {
    setIsAuthenticated(false);
    setDoctorId(null);
    localStorage.removeItem("doctorId");
  };

  // Provide values globally
  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        doctorId,
        doctorAuth,
        setDoctorAuth,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// 3️⃣ Custom hook for easy access
export const useAuth = () => useContext(AuthContext);
