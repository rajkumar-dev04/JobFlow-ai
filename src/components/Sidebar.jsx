import {
  FaBriefcase,
  FaChartPie,
  FaColumns,
  FaFileAlt,
  FaRobot,
  FaCalendarAlt,
  FaCog,
} from "react-icons/fa";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          <FaBriefcase />
        </div>

        <div>
          <h2>JobFlow</h2>
          <p>AI Career OS</p>
        </div>
      </div>

      <nav className="sidebar-nav">
        <a href="#dashboard" className="active">
          <FaChartPie /> Dashboard
        </a>

        <a href="#jobs">
          <FaColumns /> Job Board
        </a>

        <a href="#resume">
          <FaFileAlt /> Resume
        </a>

        <a href="#ai">
          <FaRobot /> AI Writer
        </a>

        <a href="#calendar">
          <FaCalendarAlt /> Calendar
        </a>

        <a href="#settings">
          <FaCog /> Settings
        </a>
      </nav>

      <div className="upgrade-box">
        <h3>JobFlow Pro</h3>
        <p>Track unlimited jobs and generate AI cover letters.</p>
        <button>Upgrade</button>
      </div>
    </aside>
  );
}

export default Sidebar;