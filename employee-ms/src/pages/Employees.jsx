import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Employee.css";

const Employees = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const [employees] = useState([
    { id: 1, name: "Lucky", dob: "28/02/2005", department: "Logistic" },
    { id: 2, name: "Vedant", dob: "01/05/2005", department: "Database" },
    { id: 3, name: "Parag", dob: "29/12/2005", department: "Database" },
    { id: 4, name: "Rohit", dob: "22/07/2004", department: "IT" },
    { id: 5, name: "Ayush", dob: "01/05/2006", department: "IT" },
  ]);

  // Navigate to AddEmployee page
  const handleAddEmployee = () => {
    navigate("/add-employee");
  };

  return (
    <div className="employees-container">
      {/* Header */}
      <div className="employees-header">
        <h2>Manage Employees</h2>
        <button className="add-btn" onClick={handleAddEmployee}>
          + Add New Employee
        </button>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search By Employee ID"
        className="search-input"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Table */}
      <table className="employees-table">
        <thead>
          <tr>
            <th>S No</th>
            <th>ID</th>
            <th>Name</th>
            <th>DOB</th>
            <th>Department</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {employees
            .filter((emp) =>
              emp.id.toString().includes(search.trim())
            )
            .map((emp, index) => (
              <tr key={emp.id}>
                <td>{index + 1}</td>
                <td>{emp.id}</td>
                <td>{emp.name}</td>
                <td>{emp.dob}</td>
                <td>{emp.department}</td>
                <td className="action-buttons">
                  <button className="view-btn">View</button>
                  <button className="edit-btn">Edit</button>
                  <button className="salary-btn">Salary</button>
                  <button className="leave-btn">Leave</button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="pagination">
        <span>Rows per page: 10</span>
        <span>
          1-{employees.length} of {employees.length}
        </span>
      </div>
    </div>
  );
};

export default Employees;
