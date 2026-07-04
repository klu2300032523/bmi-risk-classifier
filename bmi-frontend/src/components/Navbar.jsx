import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("healthBmiUser"));

  const handleLogout = () => {
    localStorage.removeItem("healthBmiUser");
    navigate("/");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        HealthBMI
      </Link>

      <div className="nav-links">
        {!user ? (
          <>
            <Link to="/login" className="login-link">
              Login
            </Link>

            <Link to="/signup" className="signup-link">
              Sign Up
            </Link>
          </>
        ) : (
          <>
            <span className="user-name">Hi, {user.fullName}</span>
            <Link to="/calculator">Calculator</Link>
            <Link to="/records">Records</Link>
            <Link to="/contact">Contact</Link>

            <button className="logout-button" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;