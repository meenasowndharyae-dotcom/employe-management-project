import React, { useState, useEffect } from "react";

function TaskManagement() {

  const [tasks, setTasks] = useState([]);

  const [form, setForm] = useState({
    title: "",
    employee: "",
    dueDate: "",
    priority: "",
    status: "",
  });

  // Get Tasks from Database
  const getTasks = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/tasks");
      const data = await response.json();

      setTasks(data);

    } catch (error) {
      console.log("Error fetching tasks:", error);
    }
  };

  useEffect(() => {
    getTasks();
  }, []);

  // Add Task to Database
  const handleAddTask = async () => {

    if (
      !form.title ||
      !form.employee ||
      !form.dueDate ||
      !form.priority ||
      !form.status
    ) {
      alert("Please fill all fields");
      return;
    }

    try {
      const response = await fetch("http://127.0.0.1:8000/tasks", {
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

      alert("Task Added Successfully!");

      setForm({
        title: "",
        employee: "",
        dueDate: "",
        priority: "",
        status: "",
      });

      getTasks();

    } catch (error) {
      alert("Backend connection failed!");
      console.log(error);
    }
  };

  return (
    <div className="task-page">

      <div className="task-header">
        <h2>Task Management</h2>
        <p>Assign and track tasks for employees</p>
      </div>

      <div className="task-container">

        <div className="task-form">

          <h3>Add New Task</h3>

          <label>Task Title</label>
          <input
            type="text"
            placeholder="Enter task title"
            value={form.title}
            onChange={(e) =>
              setForm({ ...form, title: e.target.value })
            }
          />

          <label>Assigned Employee</label>
          <input
            type="text"
            placeholder="Enter employee name"
            value={form.employee}
            onChange={(e) =>
              setForm({ ...form, employee: e.target.value })
            }
          />

          <label>Due Date</label>
          <input
            type="date"
            value={form.dueDate}
            onChange={(e) =>
              setForm({ ...form, dueDate: e.target.value })
            }
          />

          <label>Priority</label>
          <select
            value={form.priority}
            onChange={(e) =>
              setForm({ ...form, priority: e.target.value })
            }
          >
            <option value="">Select Priority</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>

          <label>Status</label>
          <select
            value={form.status}
            onChange={(e) =>
              setForm({ ...form, status: e.target.value })
            }
          >
            <option value="">Select Status</option>
            <option value="Not Started">Not Started</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

          <button onClick={handleAddTask}>
            Add Task
          </button>

        </div>

        <div className="task-list">

          <h3>Tasks List</h3>

          <table>
            <thead>
              <tr>
                <th>Task</th>
                <th>Employee</th>
                <th>Due Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {tasks.length === 0 ? (
                <tr>
                  <td colSpan="4">No tasks added yet</td>
                </tr>
              ) : (
                tasks.map((task) => (
                  <tr key={task.id}>
                    <td>{task.title}</td>
                    <td>{task.employee}</td>
                    <td>{task.dueDate}</td>
                    <td>{task.status}</td>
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

export default TaskManagement;