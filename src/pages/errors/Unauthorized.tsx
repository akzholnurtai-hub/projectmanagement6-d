"use client"

import { Link } from "react-router-dom"
import { useContext } from "react"
import { LanguageContext } from "../../context/LanguageContext"

const Unauthorized = () => {
  const { t } = useContext(LanguageContext)

  return (
    <div className="error-page">
      <h1>401</h1>
      <h2>{t("unauthorized")}</h2>
      <p>{t("unauthorizedDesc")}</p>
      <Link to="/login" className="back-link">
        {t("goToLogin")}
      </Link>
    </div>
  )
}

export default Unauthorized
