"use client"

import { useEffect, useMemo, useState, useContext } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Link } from "react-router-dom"
import type { AppDispatch, RootState } from "../store/store"
import { fetchProjects, filterProjects, clearFilter } from "../store/projectsSlice"
import { fetchTasks } from "../store/tasksSlice"
import { LanguageContext } from "../context/LanguageContext"
import ProjectCard from "../components/ProjectCard"

const Dashboard = () => {
  const dispatch = useDispatch<AppDispatch>()
  const { projects, filteredProjects, status, error } = useSelector((state: RootState) => state.projects)
  const [searchTerm, setSearchTerm] = useState("")
  const { t } = useContext(LanguageContext)

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProjects())
      dispatch(fetchTasks())
    }
  }, [status, dispatch])

  useEffect(() => {
    if (searchTerm) {
      dispatch(filterProjects(searchTerm))
    } else {
      dispatch(clearFilter())
    }
  }, [searchTerm, dispatch])

  // Group projects by status using useMemo
  const projectsByStatus = useMemo(() => {
    const grouped: { [key: string]: typeof projects } = {
      Active: [],
      Ongoing: [],
      Planned: [],
      Completed: [],
    }

    filteredProjects.forEach((project) => {
      if (grouped[project.status]) {
        grouped[project.status].push(project)
      }
    })

    return grouped
  }, [filteredProjects])

  if (status === "loading") {
    return <div className="loading">{t("loading")}</div>
  }

  if (status === "failed") {
    return <div className="error">{error}</div>
  }

  return (
    <div className="dashboard">
      <h1>{t("dashboard")}</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder={t("search")}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="projects-container">
        {Object.entries(projectsByStatus).map(([status, statusProjects]) => (
          <div key={status} className="status-group">
            <h2>
              {status} ({statusProjects.length})
            </h2>
            <div className="projects-grid">
              {statusProjects.map((project) => (
                <Link to={`/project/${project.id}`} key={project.id}>
                  <ProjectCard project={project} />
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Dashboard
