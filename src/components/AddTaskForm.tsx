"use client"

import type React from "react"

import { useState, useContext } from "react"
import { useDispatch } from "react-redux"
import { addTask } from "../store/tasksSlice"
import { LanguageContext } from "../context/LanguageContext"
import type { AppDispatch } from "../store/store"

interface AddTaskFormProps {
  projectId: number
  onClose: () => void
}

const AddTaskForm = ({ projectId, onClose }: AddTaskFormProps) => {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [status, setStatus] = useState("Planned")
  const [error, setError] = useState("")
  const dispatch = useDispatch<AppDispatch>()
  const { t } = useContext(LanguageContext)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!title.trim()) {
      setError(t("taskTitleRequired"))
      return
    }

    dispatch(
      addTask({
        title,
        description,
        status,
        projectId,
      }),
    )

    setTitle("")
    setDescription("")
    setStatus("Planned")
    onClose()
  }

  return (
    <div className="add-task-form">
      <h3>{t("addNewTask")}</h3>
      {error && <div className="error-message">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="task-title">{t("taskTitle")}</label>
          <input
            type="text"
            id="task-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={t("enterTaskTitle")}
          />
        </div>
        <div className="form-group">
          <label htmlFor="task-description">{t("taskDescription")}</label>
          <textarea
            id="task-description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder={t("enterTaskDescription")}
            rows={3}
          />
        </div>
        <div className="form-group">
          <label htmlFor="task-status">{t("status")}</label>
          <select id="task-status" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="Planned">{t("planned")}</option>
            <option value="Active">{t("active")}</option>
            <option value="In Progress">{t("inProgress")}</option>
            <option value="Ongoing">{t("ongoing")}</option>
            <option value="Completed">{t("completed")}</option>
          </select>
        </div>
        <div className="form-actions">
          <button type="button" className="cancel-button" onClick={onClose}>
            {t("cancel")}
          </button>
          <button type="submit" className="submit-button">
            {t("addTask")}
          </button>
        </div>
      </form>
    </div>
  )
}

export default AddTaskForm
