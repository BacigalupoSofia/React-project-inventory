import { api } from "../api";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Session({ onLogout }) {
  const [sessionData, setSessionData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    api
      .getProfile()
      .then((data) => {
        setSessionData(data);
      })
      .catch((error) => {
        console.error("Error fetching session data:", error);
      });
  }, []);

  const handleLogout = async () => {
    try {
      await api.logout();
      onLogout();
      navigate("/login", { replace: true });
    } catch (error) {
      setError(error.message);
    }
  };

  const navigate = useNavigate();

  return (
    <section id="center">
      <div className="session-content p-5 m-3">
        <h2>Session</h2>
        <p>
          {sessionData && (
            <p>
              {sessionData.name} - {sessionData.email}
            </p>
          )}
        </p>
        <button className="btn btn-primary" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </section>
  );
}

/* to logout: clear flask session session.clear() , react to sent logout request, react update state and redirect*/
