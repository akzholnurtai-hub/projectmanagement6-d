"use client"

import { useContext } from "react"
import { ThemeContext } from "../context/ThemeContext"
import { LanguageContext } from "../context/LanguageContext"
import { AuthContext } from "../context/AuthContext"

const Settings = () => {
  const { theme, toggleTheme } = useContext(ThemeContext)
  const { language, setLanguage, t } = useContext(LanguageContext)
  const { user } = useContext(AuthContext)

  const handleLanguageChange = (lang: "en" | "ru") => {
    console.log("Setting language to:", lang) // Дебаг үшін
    setLanguage(lang)
  }

  return (
    <div className="settings">
      <h1>{t("settings")}</h1>

      {user && (
        <div className="profile-section">
          <h2>{t("profile")}</h2>
          <div className="profile-info">
            <p>
              <strong>{t("name")}:</strong> {user.name}
            </p>
            <p>
              <strong>{t("role")}:</strong> {user.role}
            </p>
            <p>
              <strong>{t("email")}:</strong> {user.email}
            </p>
            <p>
              <strong>{t("location")}:</strong> {user.location}
            </p>
          </div>
        </div>
      )}

      <div className="settings-section">
        <h2>{t("theme")}</h2>
        <div className="setting-option">
          <label htmlFor="theme-toggle">{theme === "dark" ? t("darkMode") : t("lightMode")}</label>
          <div className="toggle-switch">
            <input type="checkbox" id="theme-toggle" checked={theme === "dark"} onChange={toggleTheme} />
            <span className="slider"></span>
          </div>
        </div>
      </div>

      <div className="settings-section">
        <h2>{t("language")}</h2>
        <div className="setting-option">
          <div className="language-buttons">
            <button className={language === "en" ? "active" : ""} onClick={() => handleLanguageChange("en")}>
              {t("english")}
            </button>
            <button className={language === "ru" ? "active" : ""} onClick={() => handleLanguageChange("ru")}>
              {t("russian")}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings
