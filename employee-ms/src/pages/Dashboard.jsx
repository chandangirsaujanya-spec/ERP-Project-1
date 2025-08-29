import { Link } from "react-router-dom";
import { 
  FaUsers, 
  FaBuilding, 
  FaMoneyBillWave, 
  FaFileAlt, 
  FaCheckCircle, 
  FaTimesCircle, 
  FaHourglassHalf 
} from "react-icons/fa";
import StatCard from "../components/StatCard";

export default function Dashboard() {
  return (
    <div className="dashboard">
      <h2>Welcome To Dashboard Saujanya ! </h2>
      <div className="cards-grid">
        <Link to="/employees" className="card-link">
          <StatCard icon={<FaUsers />} title="Total Employees" value={4} accent="#14b8a6" />
        </Link>

        <Link to="/departments" className="card-link">
          <StatCard icon={<FaBuilding />} title="Total Departments" value={3} accent="#f59e0b" />
        </Link>

        <div className="card-link disabled">
          <StatCard icon={<FaMoneyBillWave />} title="Monthly Pay" value="$1900" accent="#ef4444" />
        </div>
      </div>

      <h3>Leave Details</h3>
      <div className="leave-grid">
        <Link to="/leaves" className="leave-card teal">
          <FaFileAlt /> Leave Applied <span>4</span>
        </Link>
        <Link to="/leaves" className="leave-card green">
          <FaCheckCircle /> Leave Approved <span>2</span>
        </Link>
        <Link to="/leaves" className="leave-card yellow">
          <FaHourglassHalf /> Leave Pending <span>1</span>
        </Link>
        <Link to="/leaves" className="leave-card red">
          <FaTimesCircle /> Leave Rejected <span>1</span>
        </Link>
      </div>
    </div>
  );
}
