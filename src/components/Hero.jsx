import { FaRocket, FaPlus } from "react-icons/fa";

function Hero() {
  return (
    <section className="hero">
      <div>
        <span className="hero-badge">AI Job Application Tracker</span>
        <h1>Track every job application in one powerful workspace.</h1>
        <p>
          Manage applications, interviews, offers, resumes, cover letters and
          follow-ups with a premium AI-powered dashboard.
        </p>

        <div className="hero-buttons">
          <button>
            <FaPlus /> Add New Job
          </button>

          <button className="outline">
            <FaRocket /> Generate Cover Letter
          </button>
        </div>
      </div>

      <div className="hero-card">
        <h3>Application Progress</h3>
        <h2>72%</h2>
        <p>18 active applications this month</p>

        <div className="progress-bar">
          <span></span>
        </div>
      </div>
    </section>
  );
}

export default Hero;