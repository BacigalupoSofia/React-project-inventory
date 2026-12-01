import { Link } from "react-router-dom";

export default function Header({ page = "dashboard" }) {
  return (
    <header className="header w-100 position-relative">
      <div className="header-content d-flex align-items-center mx-3 gap-3">
        <img src="../../public/logo.png" alt="Logo" className="logo-image" />
        <div>
          <h1>Dental Inventory App</h1>
          <p>The solution for managing dental inventory</p>
        </div>
      </div>

      {page === "auth" ? (
        <nav>
          <Link to="/">Home</Link>
          <Link to="/login">Login</Link>
        </nav>
      ) : (
        <nav>
          <Link to="/">Home</Link>
          <Link to="/stock">Stock</Link>
          <Link to="/providers">Providers</Link>
          <Link to="/orders">Orders</Link>
          <Link to="/session">Session</Link>
        </nav>
      )}
    </header>
  );
}
