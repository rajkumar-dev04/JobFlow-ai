import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const data = [
  { month: "Jan", applications: 8 },
  { month: "Feb", applications: 14 },
  { month: "Mar", applications: 20 },
  { month: "Apr", applications: 18 },
  { month: "May", applications: 30 },
  { month: "Jun", applications: 42 },
];

function Analytics() {
  return (
    <section className="analytics">
      <div className="section-heading">
        <h2>Application Analytics</h2>
        <p>Track your job search progress month by month.</p>
      </div>

      <div className="chart-box">
        <ResponsiveContainer width="100%" height={320}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
            <XAxis dataKey="month" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="applications"
              stroke="#38bdf8"
              strokeWidth={4}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export default Analytics;