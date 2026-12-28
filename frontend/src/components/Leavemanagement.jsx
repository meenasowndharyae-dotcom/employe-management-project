import React, { useState, useEffect } from "react";

function LeaveManagement() {

  const [leaves, setLeaves] = useState([]);

  const [form, setForm] = useState({
    name: "",
    type: "",
    fromDate: "",
    toDate: "",
    reason: ""
  });

  // Get Leave Requests
  const getLeaves = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/leaves");
      const data = await response.json();

      setLeaves(data);

    } catch (error) {
      console.log("Error fetching leaves:", error);
    }
  };

  useEffect(() => {
    getLeaves();
  }, []);

  // Apply Leave
  const handleApplyLeave = async () => {

    if (!form.name || !form.type || !form.fromDate || !form.toDate) {
      alert("Please fill all required fields");
      return;
    }

    try {
      const response = await fetch("http://127.0.0.1:8000/leaves", {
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

      alert("Leave Applied Successfully!");

      setForm({
        name: "",
        type: "",
        fromDate: "",
        toDate: "",
        reason: ""
      });

      getLeaves();

    } catch (error) {
      alert("Backend connection failed!");
      console.log(error);
    }
  };

  return (
    <div className="leave-page">

      <div className="leave-header">
        <h2>Leave Management</h2>
        <p>Manage employee leave requests</p>
      </div>

      <div className="leave-container">

        <div className="apply-leave">

          <h3>Apply Leave</h3>

          <label>Employee Name</label>
          <input
            type="text"
            placeholder="Enter employee name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <label>Leave Type</label>
          <select
            value={form.type}
            onChange={(e) =>
              setForm({ ...form, type: e.target.value })
            }
          >
            <option value="">Select leave type</option>
            <option>Casual Leave</option>
            <option>Sick Leave</option>
          </select>

          <label>From Date</label>
          <input
            type="date"
            value={form.fromDate}
            onChange={(e) =>
              setForm({ ...form, fromDate: e.target.value })
            }
          />

          <label>To Date</label>
          <input
            type="date"
            value={form.toDate}
            onChange={(e) =>
              setForm({ ...form, toDate: e.target.value })
            }
          />

          <label>Reason</label>
          <textarea
            placeholder="Enter reason"
            value={form.reason}
            onChange={(e) =>
              setForm({ ...form, reason: e.target.value })
            }
          />

          <button type="button" onClick={handleApplyLeave}>
            Apply Leave
          </button>

        </div>

        <div className="leave-requests">

          <h3>Leave Requests</h3>

          <table>
            <thead>
              <tr>
                <th>Employee Name</th>
                <th>Leave Type</th>
                <th>From Date</th>
                <th>To Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {leaves.length === 0 ? (
                <tr>
                  <td colSpan="5">No leave requests yet</td>
                </tr>
              ) : (
                leaves.map((leave) => (
                  <tr key={leave.id}>
                    <td>{leave.name}</td>
                    <td>{leave.type}</td>
                    <td>{leave.fromDate}</td>
                    <td>{leave.toDate}</td>
                    <td>{leave.status}</td>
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

export default LeaveManagement;