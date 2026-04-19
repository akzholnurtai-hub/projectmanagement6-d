"use client"

import { useContext } from "react"
import { Link, useNavigate } from "react-router-dom"
import { AuthContext } from "../context/AuthContext"
import { LanguageContext } from "../context/LanguageContext"
import { ThemeContext } from "../context/ThemeContext"

const Navbar = () => {
  const { user, logout } = useContext(AuthContext)
  const { t } = useContext(LanguageContext)
  const { theme } = useContext(ThemeContext)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate("/login")
  }

  return (
    <nav className={`navbar ${theme}`}>
      <div className="navbar-brand">
        <Link to="/dashboard">{t("projectManagement")}</Link>
      </div>

      {user && (
        <div className="navbar-menu">
          <Link to="/dashboard" className="navbar-item">
            {t("dashboard")}
          </Link>
          <Link to="/settings" className="navbar-item">
            {t("settings")}
          </Link>
        </div>
      )}

      {user && (
        <div className="navbar-user">
          <span className="user-name">{user.name}</span>
          <button onClick={handleLogout} className="logout-button">
            {t("logout")}
          </button>
        </div>
      )}
    </nav>
  )
}

export default Navbar
