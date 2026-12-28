
import React, { useState, useEffect } from "react";

function Reports() {
  const [activeReport, setActiveReport] = useState("Employee Report");

  const [employees, setEmployees] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [leaves, setLeaves] = useState([]);

  // Get Employees
  const getEmployees = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/employees");
      const data = await response.json();

      if (Array.isArray(data)) {
        setEmployees(data);
      }
    } catch (error) {
      console.log("Employee Error:", error);
    }
  };

  // Get Attendance
  const getAttendance = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/attendance");
      const data = await response.json();

      if (Array.isArray(data)) {
        setAttendance(data);
      }
    } catch (error) {
      console.log("Attendance Error:", error);
    }
  };

  // Get Leaves
  const getLeaves = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/leaves");
      const data = await response.json();

      if (Array.isArray(data)) {
        setLeaves(data);
      }
    } catch (error) {
      console.log("Leave Error:", error);
    }
  };

  // Load Database Data
  useEffect(() => {
    getEmployees();
    getAttendance();
    getLeaves();
  }, []);

  // Employee Report
  const totalEmployees = employees.length;

  const itEmployees = employees.filter(
    (emp) => emp.department?.trim().toLowerCase() === "it"
  ).length;

  const hrEmployees = employees.filter(
    (emp) => emp.department?.trim().toLowerCase() === "hr"
  ).length;

  const financeEmployees = employees.filter(
    (emp) => emp.department?.trim().toLowerCase() === "finance"
  ).length;

  const marketingEmployees = employees.filter(
    (emp) => emp.department?.trim().toLowerCase() === "marketing"
  ).length;

  // Attendance Report
  const presentCount = attendance.filter(
    (item) => item.status?.trim().toLowerCase() === "present"
  ).length;

  const absentCount = attendance.filter(
    (item) => item.status?.trim().toLowerCase() === "absent"
  ).length;

  const onLeaveCount = attendance.filter(
    (item) => item.status?.trim().toLowerCase() === "on leave"
  ).length;

  // Leave Report
  const totalLeaves = leaves.length;

  const approvedLeaves = leaves.filter(
    (item) => item.status?.trim().toLowerCase() === "approved"
  ).length;

  const pendingLeaves = leaves.filter(
    (item) => item.status?.trim().toLowerCase() === "pending"
  ).length;

  const rejectedLeaves = leaves.filter(
    (item) => item.status?.trim().toLowerCase() === "rejected"
  ).length;

  // Report Summary
  const reportData = {
    "Employee Report": [
      { title: "Total Employees", value: totalEmployees },
      { title: "IT Employees", value: itEmployees },
      { title: "HR Employees", value: hrEmployees },
      { title: "Finance Employees", value: financeEmployees },
      { title: "Marketing Employees", value: marketingEmployees }
    ],

    "Attendance Report": [
      { title: "Present", value: presentCount },
      { title: "Absent", value: absentCount },
      { title: "On Leave", value: onLeaveCount }
    ],

    "Leave Report": [
      { title: "Total Leaves", value: totalLeaves },
      { title: "Approved", value: approvedLeaves },
      { title: "Pending", value: pendingLeaves },
      { title: "Rejected", value: rejectedLeaves }
    ],

    "Salary Report": [
      { title: "Salary Report", value: "Not Connected" }
    ]
  };

  // Department Chart
  const departmentData = [
    { name: "IT", value: itEmployees },
    { name: "HR", value: hrEmployees },
    { name: "Finance", value: financeEmployees },
    { name: "Marketing", value: marketingEmployees }
  ];

  const departmentTotal = departmentData.reduce(
    (total, item) => total + item.value,
    0
  );

  let currentPercentage = 0;

  const pieGradient = departmentTotal === 0
    ? "#e5e7eb"
    : `conic-gradient(
        ${departmentData.map((item) => {
          const start = currentPercentage;
          currentPercentage += (item.value / departmentTotal) * 100;
          return `${["#3980e8", "#f5a044", "#65b88a", "#9b83cf"][departmentData.indexOf(item)]} ${start}% ${currentPercentage}%`;
        }).join(", ")}
      )`;

  // Attendance Chart
  const attendanceData = [
    { name: "Present", value: presentCount },
    { name: "Absent", value: absentCount },
    { name: "On Leave", value: onLeaveCount }
  ];

  const maxAttendance = Math.max(
    ...attendanceData.map((item) => item.value),
    1
  );

  return (
    <div className="reports-page">

      <div className="reports-header">
        <h2>Reports</h2>
        <p>View reports and analytics</p>
      </div>

      {/* Report Tabs */}
      <div className="report-tabs">

        {Object.keys(reportData).map((report) => (
          <button
            key={report}
            className={activeReport === report ? "active" : ""}
            onClick={() => setActiveReport(report)}
          >
            {report}
          </button>
        ))}

      </div>

      {/* Report Summary */}
      <div className="report-summary">

        {reportData[activeReport].map((item, index) => (
          <div className="report-summary-card" key={index}>
            <h3>{item.title}</h3>
            <h2>{item.value}</h2>
          </div>
        ))}

      </div>

      {/* Charts */}
      <div className="report-cards">

        {/* Department Chart */}
        <div className="report-card">

          <h3>Employees by Department</h3>

          <div
            className="pie-chart"
            style={{ background: pieGradient }}
          ></div>

          <div className="chart-legend">

            {departmentData.map((item, index) => (
              <span key={item.name}>
                <span
                  style={{
                    display: "inline-block",
                    width: "10px",
                    height: "10px",
                    borderRadius: "50%",
                    marginRight: "5px",
                    background: ["#3980e8", "#f5a044", "#65b88a", "#9b83cf"][index]
                  }}
                ></span>
                {item.name} ({item.value})
              </span>
            ))}

          </div>

        </div>

        {/* Attendance Chart */}
        <div className="report-card">

          <h3>Attendance Overview</h3>

          <div className="bar-chart">

            {attendanceData.map((item, index) => (
              <div className="bar-item" key={item.name}>

                <span>{item.value}</span>

                <div
                  className="bar"
                  style={{
                    height: `${(item.value / maxAttendance) * 100}px`,
                    background: ["#3980e8", "#f5a044", "#65b88a"][index]
                  }}
                ></div>

                <p>{item.name}</p>

              </div>
            ))}

          </div>

        </div>

      </div>

    </div>
  );
}

export default Reports;
