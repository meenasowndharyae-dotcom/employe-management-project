import React from "react";
import {
  LayoutDashboard,
  Users,
  Building2,
  CalendarCheck,
  CalendarDays,
  Wallet,
  ClipboardList,
  Award,
  FileText,
  Settings,
  LogOut,
  X
} from "lucide-react";

function Sidebar({ sidebarOpen, toggleSidebar,onPageChange,currentPage}) {

  return (
    <div className={`sidebar ${sidebarOpen ? "show" : ""}`}>

      <div className="sidebar-header">
        <h2>EMS</h2>

        <X onClick={toggleSidebar} className="close-icon" />
      </div>

      <ul>
        <li className={currentPage ==="Dashboard"?"menu-item active":"menu-item"}
        onClick={()=>onPageChange("Dashboard")}
        >
          <LayoutDashboard/> Dashboard
        </li>

        <li> <Users /> Employees</li>

        <li onClick={()=>onPageChange("Departments")}>
          <Building2 /> Departments</li>
      
        <li><CalendarCheck /> Attendance</li>
       
        <li onClick={()=>onPageChange("Leavemanagement")}>
          <CalendarDays /> Leave Management</li>
        
        <li><Wallet /> Salary Management</li>
        
        <li onClick={()=>onPageChange("Taskmanagement")}>
          <ClipboardList /> Task Management</li>
        
        <li><Award /> Performance</li>

        <li onClick={()=>onPageChange("Reports")}>
          <FileText /> Reports</li>

        <li><Settings /> Settings</li>
      </ul>

      <div className="logout">
        <LogOut /> Logout
      </div>

    </div>
  );
}

export default Sidebar;