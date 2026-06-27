import { FaBriefcase, FaCalendarCheck, FaHandshake, FaTimesCircle } from "react-icons/fa";

const cards = [
  { title: "Applications", value: "48", icon: <FaBriefcase />, color: "#38bdf8" },
  { title: "Interviews", value: "12", icon: <FaCalendarCheck />, color: "#f59e0b" },
  { title: "Offers", value: "4", icon: <FaHandshake />, color: "#22c55e" },
  { title: "Rejected", value: "8", icon: <FaTimesCircle />, color: "#ef4444" },
];

function DashboardCards() {
  return (
    <section className="dashboard-cards">
      {cards.map((card, index) => (
        <div className="dashboard-card" key={index}>
          <div className="dashboard-icon" style={{ background: card.color }}>
            {card.icon}
          </div>

          <div>
            <h2>{card.value}</h2>
            <p>{card.title}</p>
          </div>
        </div>
      ))}
    </section>
  );
}

export default DashboardCards;