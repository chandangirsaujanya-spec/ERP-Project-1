import React, { useState } from "react";
import "./Salary.css";

const Salary = () => {
  const [search, setSearch] = useState("");

  // Sample salary data
  const salaryData = [
    {
      sno: 1,
      empId: "MH29",
      salary: 10000,
      allowance: 500,
      deduction: 400,
      total: 10100,
      payDate: "9/11/2024",
    },
    {
      sno: 2,
      empId: "MH05",
      salary: 12000,
      allowance: 1000,
      deduction: 500,
      total: 12500,
      payDate: "9/11/2024",
    },
  ];

  // Filter by EMP ID
  const filteredData = salaryData.filter((item) =>
    item.empId.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="salary-page">
      <h2>Salary History</h2>

      <div className="search-container">
        <input
          type="text"
          placeholder="Search By Emp ID"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <table className="salary-table">
        <thead>
          <tr>
            <th>SNO</th>
            <th>EMP ID</th>
            <th>SALARY</th>
            <th>ALLOWANCE</th>
            <th>DEDUCTION</th>
            <th>TOTAL</th>
            <th>PAY DATE</th>
          </tr>
        </thead>
        <tbody>
          {filteredData.length > 0 ? (
            filteredData.map((item) => (
              <tr key={item.sno}>
                <td>{item.sno}</td>
                <td>{item.empId}</td>
                <td>{item.salary}</td>
                <td>{item.allowance}</td>
                <td>{item.deduction}</td>
                <td>{item.total}</td>
                <td>{item.payDate}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="no-data">
                No record found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Salary;
