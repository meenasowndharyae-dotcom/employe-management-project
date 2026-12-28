
import React, { useState, useEffect } from "react";
import { Users, UserCheck, UserX } from "lucide-react";

function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [attendance, setAttendance] = useState([]);

  // Employee Form State
  const [formData, setFormData] = useState({
    name: "",
    department: "",
    email: "",
    status: "Active"
  });

  // Attendance Form State
  const [attendanceForm, setAttendanceForm] = useState({
    employeeName: "",
    attendanceDate: "",
    status: "Present"
  });

  // Get Employees
  const getEmployees = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/employees");
      const data = await response.json();

      if (Array.isArray(data)) {
        setEmployees(data);
      }
    } catch (error) {
      console.log("Employee Fetch Error:", error);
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
      console.log("Leave Fetch Error:", error);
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
      console.log("Attendance Fetch Error:", error);
    }
  };

  // Load All Data
  useEffect(() => {
    getEmployees();
    getLeaves();
    getAttendance();
  }, []);

  // Employee Count
  const totalEmployees = employees.length;

  const activeEmployees = employees.filter(
    (emp) => emp.status === "Active"
  ).length;

  const inactiveEmployees = employees.filter(
    (emp) => emp.status === "Inactive"
  ).length;

  // Leave Count
  const pendingLeaves = leaves.filter(
    (leave) => leave.status === "Pending"
  ).length;

  const approvedLeaves = leaves.filter(
    (leave) => leave.status === "Approved"
  ).length;

  const rejectedLeaves = leaves.filter(
    (leave) => leave.status === "Rejected"
  ).length;

  // Attendance Count
  const presentCount = attendance.filter(
    (item) => item.status?.trim().toLowerCase() === "present"
  ).length;

  const absentCount = attendance.filter(
    (item) => item.status?.trim().toLowerCase() === "absent"
  ).length;

  const onLeaveCount = attendance.filter(
    (item) => item.status?.trim().toLowerCase() === "on leave"
  ).length;

  // Employee Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Attendance Input Change
  const handleAttendanceChange = (e) => {
    setAttendanceForm({
      ...attendanceForm,
      [e.target.name]: e.target.value
    });
  };

  // Add Employee
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/employees",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData)
        }
      );

      const data = await response.json();

      if (!response.ok || data.error) {
        alert(data.error || "Unable to Add Employee");
        return;
      }

      alert("Employee Added Successfully!");

      setFormData({
        name: "",
        department: "",
        email: "",
        status: "Active"
      });

      getEmployees();

    } catch (error) {
      alert("Unable to Add Employee");
      console.log(error);
    }
  };

  // Add Attendance
  const handleAttendanceSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/attendance",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(attendanceForm)
        }
      );

      const data = await response.json();

      if (!response.ok || data.error) {
        alert(data.error || "Unable to Add Attendance");
        return;
      }

      alert("Attendance Added Successfully!");

      setAttendanceForm({
        employeeName: "",
        attendanceDate: "",
        status: "Present"
      });

      getAttendance();

    } catch (error) {
      alert("Unable to Add Attendance");
      console.log(error);
    }
  };

  return (
    <div className="dashboard">

      <h2>Dashboard</h2>
      <p>Welcome to Employee Management System</p>

      {/* Employee Cards */}
      <div className="dashboard-cards">

        <div className="card">
          <Users />
          <h3>Total Employees</h3>
          <h2>{totalEmployees}</h2>
        </div>

        <div className="card">
          <UserCheck />
          <h3>Active Employees</h3>
          <h2>{activeEmployees}</h2>
        </div>

        <div className="card">
          <UserX />
          <h3>Inactive Employees</h3>
          <h2>{inactiveEmployees}</h2>
        </div>

      </div>

      {/* Add Employee Form */}
      <div className="recent-employees">

        <h2>Add New Employee</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Employee Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="department"
            placeholder="Department"
            value={formData.department}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

          <button type="submit">Add Employee</button>

        </form>

      </div>

      {/* Recent Employees */}
      <div className="recent-employees">

        <h2>Recent Employees</h2>

        <table>
          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Name</th>
              <th>Department</th>
              <th>Email</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {employees.length > 0 ? (
              employees.slice(0, 5).map((employee, index) => (
                <tr key={employee.id}>
                  <td>{index + 1}</td>
                  <td>{employee.name}</td>
                  <td>{employee.department}</td>
                  <td>{employee.email}</td>
                  <td>{employee.status}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5">No Employees Added Yet</td>
              </tr>
            )}
          </tbody>
        </table>

      </div>

      {/* Department Summary */}
      <div className="department-summary">

        <h2>Department Summary</h2>

        <div className="department-list">

          {["IT", "HR", "Finance", "Marketing"].map((department) => {
            const employeeCount = employees.filter(
              (emp) =>
                emp.department?.trim().toLowerCase() ===
                department.toLowerCase()
            ).length;

            return (
              <div className="department-item" key={department}>
                <h3>{department} Department</h3>
                <p>{employeeCount} Employees</p>
              </div>
            );
          })}

        </div>
      </div>

      {/* Leave Summary */}
      <div className="department-summary">

        <h2>Leave Summary</h2>

        <div className="department-list">

          <div className="department-item">
            <h3>Pending Leaves</h3>
            <p>{pendingLeaves}</p>
          </div>

          <div className="department-item">
            <h3>Approved Leaves</h3>
            <p>{approvedLeaves}</p>
          </div>

          <div className="department-item">
            <h3>Rejected Leaves</h3>
            <p>{rejectedLeaves}</p>
          </div>

        </div>
      </div>

      {/* Add Attendance Form */}
      <div className="recent-employees">

        <h2>Add Attendance</h2>

        <form onSubmit={handleAttendanceSubmit}>

          <select
            name="employeeName"
            value={attendanceForm.employeeName}
            onChange={handleAttendanceChange}
            required
          >
            <option value="">Select Employee</option>

            {employees.map((employee) => (
              <option key={employee.id} value={employee.name}>
                {employee.name}
              </option>
            ))}

          </select>

          <input
            type="date"
            name="attendanceDate"
            value={attendanceForm.attendanceDate}
            onChange={handleAttendanceChange}
            required
          />

          <select
            name="status"
            value={attendanceForm.status}
            onChange={handleAttendanceChange}
          >
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
            <option value="On Leave">On Leave</option>
          </select>

          <button type="submit">Add Attendance</button>

        </form>
      </div>

      {/* Attendance Summary */}
      <div className="department-summary">

        <h2>Attendance Summary</h2>

        <div className="department-list">

          <div className="department-item">
            <h3>Present</h3>
            <p>{presentCount}</p>
          </div>

          <div className="department-item">
            <h3>Absent</h3>
            <p>{absentCount}</p>
          </div>

          <div className="department-item">
            <h3>On Leave</h3>
            <p>{onLeaveCount}</p>
          </div>

        </div>
      </div>

    </div>
  );
}

export default Dashboard;
