type StatCardProps = {
  label: string;
  value: string;
  helper: string;
};

const StatCard = ({ label, value, helper }: StatCardProps) => {
  return (
    <div className="stat-card">
      <p className="stat-label">{label}</p>
      <h3>{value}</h3>
      <span className="stat-helper">{helper}</span>
    </div>
  );
};

export default StatCard;
