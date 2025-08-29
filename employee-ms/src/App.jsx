import { Routes, Route, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import Sidebar from "./components/Sidebar.jsx";
import Topbar from "./components/Topbar.jsx";

import Dashboard from "./pages/Dashboard.jsx";
import Employees from "./pages/Employees.jsx";
import AddEmployee from "./pages/AddEmployee.jsx"; // <-- New page
import Departments from "./pages/Departments.jsx";
import Leaves from "./pages/Leaves.jsx";
import Salary from "./pages/Salary.jsx";
import Settings from "./pages/Settings.jsx";
import Login from "./pages/Login.jsx"; 

import "./App.css";

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();

  /** ============ Auth ============ */
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => {
    setIsAuthenticated(true);
    navigate("/", { replace: true });
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    navigate("/login", { replace: true });
  };

  /** ============ Sidebar ============ */
  const [isSidebarOpen, setIsSidebarOpen] = useState(window.innerWidth >= 1024);
  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);

  useEffect(() => {
    const handleResize = () => setIsSidebarOpen(window.innerWidth >= 1024);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  /** ============ Layout Control ============ */
  const authFreeRoutes = ["/login", "/register"];
  const hideLayout = authFreeRoutes.includes(location.pathname) || !isAuthenticated;

  return (
    <div className="layout">
      {/* Sidebar */}
      {!hideLayout && (
        <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      )}

      <div className={`main ${!hideLayout && isSidebarOpen ? "shifted" : "collapsed"}`}>
        {/* Topbar */}
        {!hideLayout && (
          <Topbar toggleSidebar={toggleSidebar} onLogout={handleLogout} />
        )}

        {/* Routes */}
        <div className="content">
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login onLogin={handleLogin} />} />

            {/* Private Routes */}
            {isAuthenticated ? (
              <>
                <Route path="/" element={<Dashboard />} />
                <Route path="/employees" element={<Employees />} />
                <Route path="/add-employee" element={<AddEmployee />} /> {/* New Route */}
                <Route path="/departments" element={<Departments />} />
                <Route path="/leaves" element={<Leaves />} />
                <Route path="/salary" element={<Salary />} />
                <Route path="/settings" element={<Settings />} />

                {/* Catch-all → Dashboard */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </>
            ) : (
              <Route path="*" element={<Navigate to="/login" replace />} />
            )}
          </Routes>
        </div>
      </div>
    </div>
  );
}
