"use client"

import { useContext } from "react"
import { Link, useLocation } from "react-router-dom"
import { useSelector } from "react-redux"
import type { RootState } from "../store/store"
import { LanguageContext } from "../context/LanguageContext"

const Sidebar = () => {
  const { projects } = useSelector((state: RootState) => state.projects)
  const { t } = useContext(LanguageContext)
  const location = useLocation()

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h3>{t("projects")}</h3>
      </div>

      <div className="sidebar-content">
        <ul className="project-list">
          {projects.map((project) => (
            <li key={project.id}>
              <Link
                to={`/project/${project.id}`}
                className={location.pathname === `/project/${project.id}` ? "active" : ""}
              >
                {project.name}
                <span className={`status-badge ${project.status.toLowerCase()}`}>{project.status}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  )
}

export default Sidebar
