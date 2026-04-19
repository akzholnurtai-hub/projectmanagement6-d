"use client"

import { useState, useContext, type FormEvent } from "react"
import { useNavigate } from "react-router-dom"
import { AuthContext } from "../context/AuthContext"
import { LanguageContext } from "../context/LanguageContext"
import { ThemeContext } from "../context/ThemeContext"

const Login = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const { login } = useContext(AuthContext)
  const { t } = useContext(LanguageContext)
  const { theme } = useContext(ThemeContext)
  const navigate = useNavigate()

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError("")

    if (!email || !password) {
      setError(t("fillAllFields"))
      return
    }

    try {
      const success = await login(email, password)
      if (success) {
        navigate("/dashboard")
      } else {
        setError(t("invalidCredentials"))
      }
    } catch (err) {
      setError(t("loginError"))
    }
  }

  return (
    <div className={`login-container ${theme}`}>
      <div className="login-form">
        <h1>{t("login")}</h1>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email@example.com"
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">{t("password")}</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="********"
            />
          </div>
          <button type="submit" className="login-button">
            {t("login")}
          </button>
        </form>
        <div className="login-hint">
          <p>{t("testAccount")}</p>
          <p>{t("testPassword")}</p>
        </div>
      </div>
    </div>
  )
}

export default Login
