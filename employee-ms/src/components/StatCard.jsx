export default function StatCard({ icon, title, value, accent }) {
  return (
    <div className="stat-card">
      <div className="stat-icon" style={{ background: accent }}>
        {icon}
      </div>
      <div>
        <h4>{title}</h4>
        <p>{value}</p>
      </div>
    </div>
  );
}
