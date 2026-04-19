"use client"

import { Link } from "react-router-dom"
import { useContext } from "react"
import { LanguageContext } from "../../context/LanguageContext"

const NotFound = () => {
  const { t } = useContext(LanguageContext)

  return (
    <div className="error-page">
      <h1>404</h1>
      <h2>{t("pageNotFound")}</h2>
      <p>{t("pageNotFoundDesc")}</p>
      <Link to="/dashboard" className="back-link">
        {t("returnToHome")}
      </Link>
    </div>
  )
}

export default NotFound
