"use client"

import { Link } from "react-router-dom"
import { useContext } from "react"
import { LanguageContext } from "../../context/LanguageContext"

const ServerError = () => {
  const { t } = useContext(LanguageContext)

  return (
    <div className="error-page">
      <h1>500</h1>
      <h2>{t("serverError")}</h2>
      <p>{t("serverErrorDesc")}</p>
      <Link to="/dashboard" className="back-link">
        {t("returnToHome")}
      </Link>
    </div>
  )
}

export default ServerError
