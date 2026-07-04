import { Link } from "react-router-dom";

function Home() {
  const user = JSON.parse(localStorage.getItem("healthBmiUser"));

  return (
    <div className="home-page">
      {!user ? (
        <section className="welcome-page">
          <p className="tag">HEALTHBMI PORTAL</p>

          <h1>Welcome to HealthBMI</h1>

          <p className="hero-text">
            A secure portal for BMI calculation and cardiometabolic risk guidance.
          </p>

          <div className="hero-buttons">
            <Link to="/login" className="primary-button">
              Login
            </Link>

            <Link to="/signup" className="secondary-button">
              Create Account
            </Link>
          </div>
        </section>
      ) : (
        <section className="welcome-page">
          <p className="tag">LOGIN SUCCESSFUL</p>

          <h1>Successfully Logged In, {user.fullName}!</h1>

          <p className="hero-text">
            Your account is active. You can now calculate BMI, save health
            assessments, and view your records.
          </p>

          <div className="hero-buttons">
            <Link to="/calculator" className="primary-button">
              Start BMI Assessment
            </Link>

            <Link to="/records" className="secondary-button">
              View Records
            </Link>
          </div>
        </section>
      )}

      <p className="disclaimer">
        Disclaimer: This platform provides general health guidance only and is
        not a medical diagnosis.
      </p>
    </div>
  );
}

export default Home;