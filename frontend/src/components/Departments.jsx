import React, { useState, useEffect } from "react";

function Departments() {

  const [departments, setDepartments] = useState([]);

  const [form, setForm] = useState({
    name: "",
    companyType: "",
    description: "",
  });

  // Get Departments from Database
  const getDepartments = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/departments");
      const data = await response.json();

      setDepartments(
        data.map((dept) => ({
          ...dept,
          companyType: dept.company_type
        }))
      );

    } catch (error) {
      console.log("Error fetching departments:", error);
    }
  };

  // Load departments when page opens
  useEffect(() => {
    getDepartments();
  }, []);

  // Add Department to Database
  const handleAddDepartment = async () => {

    if (!form.name || !form.companyType) {
      alert("Please fill all required fields");
      return;
    }

    try {
      const response = await fetch("http://127.0.0.1:8000/departments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const data = await response.json();

      if (data.error) {
        alert(data.error);
        return;
      }

      alert("Department Added Successfully!");

      setForm({
        name: "",
        companyType: "",
        description: ""
      });

      getDepartments();

    } catch (error) {
      alert("Backend connection failed!");
      console.log(error);
    }
  };

  return (
    <div className="departments">

      <h2>Departments</h2>
      <p>Manage all company departments</p>

      <div className="department-container">

        <div className="add-department">

          <h3>Add Department</h3>

          <label>Department Name</label>
          <input
            type="text"
            placeholder="Enter department name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <label>Company Type</label>
          <select
            value={form.companyType}
            onChange={(e) =>
              setForm({ ...form, companyType: e.target.value })
            }
          >
            <option value="">Select Company Type</option>
            <option value="IT">IT</option>
            <option value="Non-IT">Non-IT</option>
          </select>

          <label>Description</label>
          <textarea
            placeholder="Enter description"
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
          />

          <button onClick={handleAddDepartment}>
            Add Department
          </button>

        </div>

        <div className="department-list">

          <h3>Department List</h3>

          <table>
            <thead>
              <tr>
                <th>Department Name</th>
                <th>Company Type</th>
                <th>Description</th>
              </tr>
            </thead>

            <tbody>
              {departments.length === 0 ? (
                <tr>
                  <td colSpan="3">No departments added yet</td>
                </tr>
              ) : (
                departments.map((dept) => (
                  <tr key={dept.id}>
                    <td>{dept.name}</td>
                    <td>{dept.companyType}</td>
                    <td>{dept.description}</td>
                  </tr>
                ))
              )}
            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default Departments;