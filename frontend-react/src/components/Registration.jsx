import { Link } from "react-router-dom";

export default function Registration() {
  return (
    <div className="register-section">
      <h2>Create an account</h2>

      <form>
        <div className="form-group">
          <label htmlFor="clinicName">Clinic name</label>
          <input
            type="text"
            className="form-control"
            id="clinicName"
            placeholder="Enter clinic name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="registerEmail">Email address</label>
          <input
            type="email"
            className="form-control"
            id="registerEmail"
            placeholder="Enter email"
          />
        </div>

        <div className="form-group">
          <label htmlFor="registerPassword">Password</label>
          <input
            type="password"
            className="form-control"
            id="registerPassword"
            placeholder="Create a password"
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Register
        </button>
      </form>

      <p className="mt-3">
        <Link to="/login">Already have an account?</Link>
      </p>
    </div>
  );
}
