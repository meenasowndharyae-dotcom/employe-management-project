import React, { useState, useEffect } from "react";

function Employees() {

  const [employees, setEmployees] = useState([]);

  const [formData, setFormData] = useState({
    employeeCode: "",
    name: "",
    department: "",
    email: "",
    status: "Active"
  });

  // Get Employees from Database
  const getEmployees = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/employees");
      const data = await response.json();

      setEmployees(data);
    } catch (error) {
      console.log("Error:", error);
    }
  };

  useEffect(() => {
    getEmployees();
  }, []);

  // Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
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

      if (data.error) {
        alert(data.error);
        return;
      }

      alert("Employee Added Successfully!");

      setFormData({
        employeeCode: "",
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

  return (
    <div className="dashboard">

      <h2>Employees</h2>
      <p>Manage your employees here.</p>

      {/* Employee Form */}
      <div className="card">

        <h3>Add Employee</h3>

        <form onSubmit={handleSubmit}>

          <label>Employee ID</label>
          <input
            type="text"
            name="employeeCode"
            value={formData.employeeCode}
            onChange={handleChange}
            placeholder="Enter Employee ID"
            required
          />

          <label>Employee Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter Employee Name"
            required
          />

          <label>Department</label>
          <input
            type="text"
            name="department"
            value={formData.department}
            onChange={handleChange}
            placeholder="Enter Department"
            required
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter Email"
            required
          />

          <label>Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

          <button type="submit">
            Add Employee
          </button>

        </form>

      </div>

      {/* Employee List */}
      <div className="card">

        <h3>Employee List</h3>

        <table>
          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Employee Name</th>
              <th>Department</th>
              <th>Email</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>

            {employees.length > 0 ? (

              employees.map((employee) => (
                <tr key={employee.id}>
                  <td>{employee.employeeCode}</td>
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

    </div>
  );
}

export default Employees;