import React, { useState } from "react";
import "./Leaves.css";

const Leaves = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const leavesData = [
    { id: 1, empId: "MH29", name: "Parag", type: "Sick Leave", dept: "Logistic", days: 4, status: "Approved" },
    { id: 2, empId: "MH01", name: "Vedant", type: "Casual Leave", dept: "Logistic", days: 1, status: "Approved" },
    { id: 3, empId: "MH05", name: "Ayush", type: "Sick Leave", dept: "Database", days: 1, status: "Rejected" },
    { id: 4, empId: "MH22", name: "Rohit", type: "Annual Leave", dept: "Database", days: 2, status: "Pending" },
  ];

  // Search + Filter logic
  const filteredLeaves = leavesData.filter(
    (leave) =>
      leave.empId.toLowerCase().includes(search.toLowerCase()) &&
      (filter === "All" || leave.status === filter)
  );

  return (
    <div className="leaves-container">
      <h2 className="title">Manage Leaves</h2>

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search By Emp ID"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-box"
      />

      {/* Filter Buttons */}
      <div className="filter-buttons">
        <button
          className={`filter-btn ${filter === "Pending" ? "active" : ""}`}
          onClick={() => setFilter("Pending")}
        >
          Pending
        </button>
        <button
          className={`filter-btn ${filter === "Approved" ? "active" : ""}`}
          onClick={() => setFilter("Approved")}
        >
          Approved
        </button>
        <button
          className={`filter-btn ${filter === "Rejected" ? "active" : ""}`}
          onClick={() => setFilter("Rejected")}
        >
          Rejected
        </button>
        <button
          className={`filter-btn ${filter === "All" ? "active" : ""}`}
          onClick={() => setFilter("All")}
        >
          All
        </button>
      </div>

      {/* Table */}
      <table className="leaves-table">
        <thead>
          <tr>
            <th>S No</th>
            <th>Emp ID</th>
            <th>Name</th>
            <th>Leave Type</th>
            <th>Department</th>
            <th>Days</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredLeaves.length > 0 ? (
            filteredLeaves.map((leave, index) => (
              <tr key={leave.id}>
                <td>{index + 1}</td>
                <td>{leave.empId}</td>
                <td>{leave.name}</td>
                <td>{leave.type}</td>
                <td>{leave.dept}</td>
                <td>{leave.days}</td>
                <td className={`status ${leave.status.toLowerCase()}`}>
                  {leave.status}
                </td>
                <td>
                  <button className="view-btn">View</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8" style={{ textAlign: "center" }}>
                No records found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="pagination">
        Rows per page: 10 &nbsp;&nbsp; 1-{filteredLeaves.length} of{" "}
        {filteredLeaves.length}
      </div>
    </div>
  );
};

export default Leaves;
