import React from "react"
import { FiMenu } from "react-icons/fi"
import { BiLogOut } from "react-icons/bi"
import "./Topbar.css"

export default function Topbar({ toggleSidebar, onLogout }) {
  return (
    <div className="topbar">
      {/* Sidebar Toggle */}
      <button className="toggle-btn" onClick={toggleSidebar}>
        <FiMenu size={22} />
      </button>

      {/* App Title */}
      <h1 className="app-title">Employee MS</h1>

      {/* Logout */}
      <button className="logout-btn" onClick={onLogout}>
        <BiLogOut size={20} style={{ marginRight: "6px" }} />
        Logout
      </button>
    </div>
  )
}
