import {
  FaSearch,
  FaBell,
  FaMoon,
  FaUserCircle,
} from "react-icons/fa";

function Topbar() {
  return (
    <header className="topbar">
      <div className="search-box">
        <FaSearch />
        <input
          type="text"
          placeholder="Search jobs, companies..."
        />
      </div>

      <div className="topbar-right">
        <button>
          <FaMoon />
        </button>

        <button>
          <FaBell />
        </button>

        <div className="profile">
          <FaUserCircle />
          <div>
            <h4>Raj Kumar</h4>
            <p>Frontend Developer</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Topbar;