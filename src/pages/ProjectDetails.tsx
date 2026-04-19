"use client"

import type React from "react"

import { useEffect, useState, useContext, useCallback } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import type { AppDispatch, RootState } from "../store/store"
import { fetchProjects } from "../store/projectsSlice"
import { fetchTasks, updateTaskStatus, type Task } from "../store/tasksSlice"
import { LanguageContext } from "../context/LanguageContext"
import AddTaskForm from "../components/AddTaskForm"

// Column constants for drag and drop
const COLUMN_PLANNED = "Planned"
const COLUMN_ACTIVE = "Active"
const COLUMN_IN_PROGRESS = "In Progress"
const COLUMN_COMPLETED = "Completed"
const COLUMN_ONGOING = "Ongoing"

const ProjectDetails = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const dispatch = useDispatch<AppDispatch>()
  const { projects, status: projectsStatus } = useSelector((state: RootState) => state.projects)
  const { tasks, status: tasksStatus } = useSelector((state: RootState) => state.tasks)
  const { t } = useContext(LanguageContext)
  const [showAddTaskForm, setShowAddTaskForm] = useState(false)

  // State for drag-and-drop
  const [draggedTask, setDraggedTask] = useState<Task | null>(null)

  const [columns, setColumns] = useState<{
    [key: string]: {
      title: string
      items: Task[]
    }
  }>({
    [COLUMN_PLANNED]: {
      title: t("planned"),
      items: [],
    },
    [COLUMN_ACTIVE]: {
      title: t("active"),
      items: [],
    },
    [COLUMN_IN_PROGRESS]: {
      title: t("inProgress"),
      items: [],
    },
    [COLUMN_ONGOING]: {
      title: t("ongoing"),
      items: [],
    },
    [COLUMN_COMPLETED]: {
      title: t("completed"),
      items: [],
    },
  })

  // Update column titles when language changes
  useEffect(() => {
    setColumns((prevColumns) => ({
      ...prevColumns,
      [COLUMN_PLANNED]: {
        ...prevColumns[COLUMN_PLANNED],
        title: t("planned"),
      },
      [COLUMN_ACTIVE]: {
        ...prevColumns[COLUMN_ACTIVE],
        title: t("active"),
      },
      [COLUMN_IN_PROGRESS]: {
        ...prevColumns[COLUMN_IN_PROGRESS],
        title: t("inProgress"),
      },
      [COLUMN_ONGOING]: {
        ...prevColumns[COLUMN_ONGOING],
        title: t("ongoing"),
      },
      [COLUMN_COMPLETED]: {
        ...prevColumns[COLUMN_COMPLETED],
        title: t("completed"),
      },
    }))
  }, [t])

  useEffect(() => {
    if (projectsStatus === "idle") {
      dispatch(fetchProjects())
    }
    if (tasksStatus === "idle") {
      dispatch(fetchTasks())
    }
  }, [projectsStatus, tasksStatus, dispatch])

  useEffect(() => {
    if (tasks.length > 0 && id) {
      const projectId = Number.parseInt(id)
      const projectTasks = tasks.filter((task) => task.projectId === projectId)

      const newColumns = { ...columns }

      // Clear all columns
      Object.keys(newColumns).forEach((key) => {
        newColumns[key].items = []
      })

      // Distribute tasks by status
      projectTasks.forEach((task) => {
        if (newColumns[task.status]) {
          newColumns[task.status].items.push(task)
        } else {
          // If status doesn't match any column, add to "Active"
          newColumns[COLUMN_ACTIVE].items.push(task)
        }
      })

      setColumns((prevColumns) => ({
        ...prevColumns,
        ...Object.fromEntries(
          Object.entries(newColumns).map(([key, column]) => [
            key,
            {
              title: prevColumns[key].title, // Preserve translation
              items: column.items,
            },
          ]),
        ),
      }))
    }
  }, [tasks, id])

  const project = projects.find((p) => p.id === Number.parseInt(id || "0"))

  // Drag-and-drop functions
  const handleDragStart = useCallback((e: React.DragEvent<HTMLDivElement>, task: Task) => {
    e.dataTransfer.effectAllowed = "move"
    e.dataTransfer.setData("text/plain", task.id.toString())
    setDraggedTask(task)

    // Add the dragging class immediately without setTimeout
    if (e.currentTarget && e.currentTarget.classList) {
      e.currentTarget.classList.add("dragging")
    }
  }, [])

  const handleDragEnd = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    if (e.currentTarget && e.currentTarget.classList) {
      e.currentTarget.classList.remove("dragging")
    }
  }, [])

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault() // Important - prevents default behavior
    e.dataTransfer.dropEffect = "move"

    if (e.currentTarget && e.currentTarget.classList) {
      e.currentTarget.classList.add("drag-over")
    }
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    if (e.currentTarget && e.currentTarget.classList) {
      e.currentTarget.classList.remove("drag-over")
    }
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>, columnId: string) => {
      e.preventDefault()

      if (e.currentTarget && e.currentTarget.classList) {
        e.currentTarget.classList.remove("drag-over")
      }

      const taskId = Number.parseInt(e.dataTransfer.getData("text/plain"))

      if (!taskId || !draggedTask) return

      // If task is dropped in a different column
      if (draggedTask.status !== columnId) {
        // Remove task from source column
        const sourceColumn = columns[draggedTask.status]
        const sourceItems = sourceColumn.items.filter((item) => item.id !== draggedTask.id)

        // Add task to destination column
        const destColumn = columns[columnId]
        const updatedTask = { ...draggedTask, status: columnId }
        const destItems = [...destColumn.items, updatedTask]

        // Update columns
        setColumns({
          ...columns,
          [draggedTask.status]: {
            ...sourceColumn,
            items: sourceItems,
          },
          [columnId]: {
            ...destColumn,
            items: destItems,
          },
        })

        // Update task status in Redux
        dispatch(
          updateTaskStatus({
            taskId: draggedTask.id,
            newStatus: columnId,
          }),
        )
      }

      setDraggedTask(null)
    },
    [columns, draggedTask, dispatch],
  )

  if (projectsStatus === "loading" || tasksStatus === "loading") {
    return <div className="loading">{t("loading")}</div>
  }

  if (!project) {
    return <div className="error">{t("projectNotFound")}</div>
  }

  return (
    <div className="project-details">
      <button onClick={() => navigate(-1)} className="back-button">
        &larr; {t("back")}
      </button>

      <h1>{project.name}</h1>
      <p className="project-description">{project.description}</p>
      <div className="project-status">
        {t("status")}: {project.status}
      </div>

      <div className="project-actions">
        <h2>{t("tasks")}</h2>
        <button className="add-task-button" onClick={() => setShowAddTaskForm(true)}>
          + {t("addTask")}
        </button>
      </div>

      {showAddTaskForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <button className="close-modal" onClick={() => setShowAddTaskForm(false)}>
              &times;
            </button>
            <AddTaskForm projectId={Number.parseInt(id || "0")} onClose={() => setShowAddTaskForm(false)} />
          </div>
        </div>
      )}

      <div className="kanban-board">
        {Object.entries(columns).map(([columnId, column]) => (
          <div
            className="kanban-column"
            key={columnId}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, columnId)}
          >
            <h3>{column.title}</h3>
            <div className="task-list">
              {column.items.map((task) => (
                <div
                  key={task.id}
                  className="task-card"
                  draggable
                  onDragStart={(e) => handleDragStart(e, task)}
                  onDragEnd={handleDragEnd}
                >
                  <div className="task-title">{task.title}</div>
                  {task.description && <div className="task-description">{task.description}</div>}
                  <div className="task-id">ID: {task.id}</div>
                </div>
              ))}
              {column.items.length === 0 && <div className="empty-column-message">{t("dropTasksHere")}</div>}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProjectDetails
