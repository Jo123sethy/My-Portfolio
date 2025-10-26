// ✅ src/components/protectedrouting/ProtectedRouting.jsx
import React from "react";
import { Navigate } from "react-router-dom";
import { getToken } from "../auth/Auth"; // ✅ correct import path

const ProtectedRouting = ({ children }) => {
  const token = getToken();

  return token ? children : <Navigate to="/login" />;
};

export default ProtectedRouting;
