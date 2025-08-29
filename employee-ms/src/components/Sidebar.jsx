import { NavLink } from "react-router-dom"
import {
  FaTachometerAlt,
  FaUsers,
  FaBuilding,
  FaCalendarAlt,
  FaMoneyBillWave,
  FaCog,
  FaTimes
} from "react-icons/fa"

export default function Sidebar({ isOpen, toggleSidebar }) {
  return (
    <div className={`sidebar ${isOpen ? "open" : "closed"}`}>
      {/* Header */}
      <div className="sidebar-header">
        {isOpen && <span className="brand">ERP System</span>}
        <button className="menu-toggle" onClick={toggleSidebar}>
          <FaTimes />
        </button>
      </div>

      {/* Nav */}
      <nav>
        <NavLink to="/" className="nav-item">
          <FaTachometerAlt className="icon" title="Dashboard" />
          {isOpen && <span className="label">Dashboard</span>}
        </NavLink>
        <NavLink to="/employees" className="nav-item">
          <FaUsers className="icon" title="Employees" />
          {isOpen && <span className="label">Employees</span>}
        </NavLink>
        <NavLink to="/departments" className="nav-item">
          <FaBuilding className="icon" title="Departments" />
          {isOpen && <span className="label">Departments</span>}
        </NavLink>
        <NavLink to="/leaves" className="nav-item">
          <FaCalendarAlt className="icon" title="Leaves" />
          {isOpen && <span className="label">Leaves</span>}
        </NavLink>
        <NavLink to="/salary" className="nav-item">
          <FaMoneyBillWave className="icon" title="Salary" />
          {isOpen && <span className="label">Salary</span>}
        </NavLink>
        <NavLink to="/settings" className="nav-item">
          <FaCog className="icon" title="Settings" />
          {isOpen && <span className="label">Settings</span>}
        </NavLink>
      </nav>
    </div>
  )
}
