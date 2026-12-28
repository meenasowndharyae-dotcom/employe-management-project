import React, { useState } from "react";
import Navbar from "./components/navbar";
import Sidebar from "./components/sidebar";
import Dashboard from "./components/Dashboard";
import Employees from "./components/Employees";
import Departments from "./components/Departments";
import Leavemanagement from "./components/Leavemanagement";
import Taskmanagement from "./components/Taskmanagement";
import Reports from "./components/Reports";
import "./App.css";



function App() {

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState("Dashboard");

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="app">

      <Navbar toggleSidebar={toggleSidebar} />

      <Sidebar
        sidebarOpen={sidebarOpen}
        toggleSidebar={toggleSidebar}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      
      />

      <div className="main-content">
          {currentPage === "Dashboard" && <Dashboard />}
          {currentPage === "Departments" && <Departments />}
          {currentPage ==="Leavemanagement" && <Leavemanagement/>}
          {currentPage === "Taskmanagement" && <Taskmanagement />}
          {currentPage ==="Reports"&& <Reports/>}
      </div>

    </div>
  );
}

export default App;