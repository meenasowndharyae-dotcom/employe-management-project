import React from "react";
import { Menu,Search, User } from "lucide-react";

function Navbar({ toggleSidebar }) {
  return (
    <div className="navbar">

      <div className="nav-left">
        <Menu onClick={toggleSidebar} className="menu-icon" />
        <h2>Employee Management System</h2>
      </div>

      <div className="nav-right">
        <Search className="nav-icon" />
        <User className="nav-icon" />
      </div>

    </div>
  );
}

export default Navbar;