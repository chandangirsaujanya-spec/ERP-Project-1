import React, { useState } from "react";
import "./Settings.css";

const Settings = () => {
  const [activeTab, setActiveTab] = useState("roles");

  // Roles state
  const [roles, setRoles] = useState([
    { id: 1, name: "Admin" },
    { id: 2, name: "Manager" },
    { id: 3, name: "Employee" },
  ]);

  // Departments state
  const [departments, setDepartments] = useState([
    "HR", "IT", "Finance", "Logistics", "Sales"
  ]);

  // Leave Policies state
  const [leavePolicies, setLeavePolicies] = useState({
    annual: 20,
    sick: 10,
    casual: 5,
  });

  // Notifications state
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    inApp: true,
  });

  /** ===== Handlers ===== */
  const handleRoleChange = (id, value) => {
    setRoles(roles.map(role => role.id === id ? { ...role, name: value } : role));
  };
  const handleAddRole = () => setRoles([...roles, { id: roles.length + 1, name: "" }]);
  const handleDeleteRole = (id) => setRoles(roles.filter(role => role.id !== id));

  const handleDepartmentChange = (index, value) => {
    const updated = [...departments];
    updated[index] = value;
    setDepartments(updated);
  };
  const handleAddDepartment = () => setDepartments([...departments, ""]);
  const handleDeleteDepartment = (index) => {
    const updated = [...departments];
    updated.splice(index, 1);
    setDepartments(updated);
  };

  const handleLeaveChange = (type, value) => {
    setLeavePolicies({ ...leavePolicies, [type]: Number(value) });
  };

  const handleNotificationChange = (type) => {
    setNotifications({ ...notifications, [type]: !notifications[type] });
  };

  const handleSave = () => {
    console.log("Roles:", roles);
    console.log("Departments:", departments);
    console.log("Leave Policies:", leavePolicies);
    console.log("Notifications:", notifications);
    alert("Settings Saved Successfully!");
  };

  return (
    <div className="settings-container">
      <h2>Employee Management Settings</h2>

      {/* Tabs */}
      <div className="tabs">
        <button
          className={activeTab === "roles" ? "active" : ""}
          onClick={() => setActiveTab("roles")}
        >
          Roles
        </button>
        <button
          className={activeTab === "departments" ? "active" : ""}
          onClick={() => setActiveTab("departments")}
        >
          Departments
        </button>
        <button
          className={activeTab === "leave" ? "active" : ""}
          onClick={() => setActiveTab("leave")}
        >
          Leave Policies
        </button>
        <button
          className={activeTab === "notifications" ? "active" : ""}
          onClick={() => setActiveTab("notifications")}
        >
          Notifications
        </button>
      </div>

      {/* Tab Content */}
      <div className="tab-content">
        {/* Roles */}
        {activeTab === "roles" && (
          <div className="tab-section">
            {roles.map(role => (
              <div key={role.id} className="form-group-inline">
                <input
                  type="text"
                  value={role.name}
                  onChange={(e) => handleRoleChange(role.id, e.target.value)}
                  placeholder="Role Name"
                />
                <button className="btn-delete" onClick={() => handleDeleteRole(role.id)}>Delete</button>
              </div>
            ))}
            <button className="btn-add" onClick={handleAddRole}>+ Add Role</button>
          </div>
        )}

        {/* Departments */}
        {activeTab === "departments" && (
          <div className="tab-section">
            {departments.map((dep, index) => (
              <div key={index} className="form-group-inline">
                <input
                  type="text"
                  value={dep}
                  onChange={(e) => handleDepartmentChange(index, e.target.value)}
                  placeholder="Department Name"
                />
                <button className="btn-delete" onClick={() => handleDeleteDepartment(index)}>Delete</button>
              </div>
            ))}
            <button className="btn-add" onClick={handleAddDepartment}>+ Add Department</button>
          </div>
        )}

        {/* Leave Policies */}
        {activeTab === "leave" && (
          <div className="tab-section">
            <div className="form-group-inline">
              <label>Annual Leave:</label>
              <input type="number" value={leavePolicies.annual} onChange={(e) => handleLeaveChange("annual", e.target.value)} />
            </div>
            <div className="form-group-inline">
              <label>Sick Leave:</label>
              <input type="number" value={leavePolicies.sick} onChange={(e) => handleLeaveChange("sick", e.target.value)} />
            </div>
            <div className="form-group-inline">
              <label>Casual Leave:</label>
              <input type="number" value={leavePolicies.casual} onChange={(e) => handleLeaveChange("casual", e.target.value)} />
            </div>
          </div>
        )}

        {/* Notifications */}
        {activeTab === "notifications" && (
          <div className="tab-section">
            <div className="form-group-inline">
              <label>Email Notifications:</label>
              <input type="checkbox" checked={notifications.email} onChange={() => handleNotificationChange("email")} />
            </div>
            <div className="form-group-inline">
              <label>SMS Notifications:</label>
              <input type="checkbox" checked={notifications.sms} onChange={() => handleNotificationChange("sms")} />
            </div>
            <div className="form-group-inline">
              <label>In-App Notifications:</label>
              <input type="checkbox" checked={notifications.inApp} onChange={() => handleNotificationChange("inApp")} />
            </div>
          </div>
        )}
      </div>

      <button className="btn-save" onClick={handleSave}>Save Settings</button>
    </div>
  );
};

export default Settings;
