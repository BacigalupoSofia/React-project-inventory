import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../components/Login";
import Registration from "../components/Registration";

export default function AuthPage({ onLogin }) {
  return (
    <div className="auth-layout">
      <div className="auth-container">
        <Routes>
          <Route path="/login" element={<Login onLogin={onLogin} />} />

          <Route path="/registration" element={<Registration />} />

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </div>
  );
}
