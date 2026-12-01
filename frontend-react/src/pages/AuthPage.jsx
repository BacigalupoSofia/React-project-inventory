import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../components/Login";
import Registration from "../components/Registration";
import AuthLayout from "../layouts/AuthLayout";

export default function AuthPage({ onLogin }) {
  return (
    <AuthLayout>
      <div className="auth-container">
        <Routes>
          <Route path="/login" element={<Login onLogin={onLogin} />} />

          <Route path="/registration" element={<Registration />} />

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </AuthLayout>
  );
}
