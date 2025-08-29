import React, { useState } from "react";
import "./Departments.css";

const Departments = () => {
  const [search, setSearch] = useState("");
  const [departments, setDepartments] = useState([
    { id: 1, name: "IT" },
    { id: 2, name: "Database" },
    { id: 3, name: "Logistic" },
    { id: 4, name: "Monitoring" },
  ]);

  const handleDelete = (id) => {
    setDepartments(departments.filter((dept) => dept.id !== id));
  };

  const handleEdit = (id) => {
    alert(`Edit Department ID: ${id}`);
  };

  return (
    <div className="departments-container">
      <div className="departments-header">
        <h2>Manage Departments</h2>
        <button className="add-btn">Add New Department</button>
      </div>

      <input
        type="text"
        placeholder="Search By Department"
        className="search-input"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table className="departments-table">
        <thead>
          <tr>
            <th>S No</th>
            <th>Department</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {departments
            .filter((dept) =>
              dept.name.toLowerCase().includes(search.toLowerCase())
            )
            .map((dept, index) => (
              <tr key={dept.id}>
                <td>{index + 1}</td>
                <td>{dept.name}</td>
                <td>
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(dept.id)}
                  >
                    Edit
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(dept.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>

      <div className="pagination">
        <span>Rows per page: 10</span>
        <span>1-4 of {departments.length}</span>
      </div>
    </div>
  );
};

export default Departments;
