import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { api } from "../api";

export default function Registration() {
  const [clinicName, setClinicName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // useStates for error and success messages
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setMessage("");
    setError("");
    async function register() {
      try {
        const response = await api.register(clinicName, email, password);

        setMessage(response.message);
        setTimeout(() => {
          navigate("/login");
        }, 2000);
      } catch (error) {
        setError(error.message);
      }
    }

    register();
  };

  const onChange = (event) => {
    const { name, value } = event.target;

    switch (name) {
      case "clinicName":
        setClinicName(value);
        break;

      case "email":
        setEmail(value);
        break;

      case "password":
        setPassword(value);
        break;

      default:
        break;
    }
  };

  const navigate = useNavigate();

  return (
    <div className="register-section">
      <h2>Create an account</h2>

      {message && <div className="alert alert-success">{message}</div>}

      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="clinicName">Clinic name</label>
          <input
            type="text"
            className="form-control"
            id="clinicName"
            placeholder="Enter clinic name"
            value={clinicName}
            name="clinicName"
            onChange={onChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="registerEmail">Email address</label>
          <input
            type="email"
            className="form-control"
            id="registerEmail"
            placeholder="Enter email"
            value={email}
            name="email"
            onChange={onChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="registerPassword">Password</label>
          <input
            type="password"
            className="form-control"
            id="registerPassword"
            placeholder="Create a password"
            value={password}
            name="password"
            onChange={onChange}
          />
        </div>

        <button type="submit" className="btn btn-submit">
          Register
        </button>
      </form>

      <p className="mt-3">
        <Link to="/login" className="btn-link">
          Already have an account?
        </Link>
      </p>
    </div>
  );
}
