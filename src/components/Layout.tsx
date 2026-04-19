"use client"

import { Outlet } from "react-router-dom"
import Navbar from "./Navbar"
import Sidebar from "./Sidebar"
import { useContext } from "react"
import { ThemeContext } from "../context/ThemeContext"

const Layout = () => {
  const { theme } = useContext(ThemeContext)

  return (
    <div className={`app-container ${theme}`}>
      <Navbar />
      <div className="content-container">
        <Sidebar />
        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout
