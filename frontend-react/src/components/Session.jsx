import { api } from "../api";
import { useState, useEffect } from "react";

export default function Session() {
  const [sessionData, setSessionData] = useState(null);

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

  return (
    <section id="center">
      <div className="session-content p-5 m-3">
        <h2>Session</h2>
        <p>{sessionData && Object.values(sessionData).join(", ")}</p>
      </div>
    </section>
  );
}
