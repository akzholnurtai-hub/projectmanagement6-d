"use client"

import { useReducer } from "react"

interface TaskFormState {
  title: string
  description: string
  status: string
  errors: {
    title?: string
    description?: string
  }
}

type TaskFormAction =
  | { type: "SET_TITLE"; payload: string }
  | { type: "SET_DESCRIPTION"; payload: string }
  | { type: "SET_STATUS"; payload: string }
  | { type: "VALIDATE_FORM" }
  | { type: "RESET_FORM" }

const initialState: TaskFormState = {
  title: "",
  description: "",
  status: "Planned",
  errors: {},
}

const taskFormReducer = (state: TaskFormState, action: TaskFormAction): TaskFormState => {
  switch (action.type) {
    case "SET_TITLE":
      return { ...state, title: action.payload }
    case "SET_DESCRIPTION":
      return { ...state, description: action.payload }
    case "SET_STATUS":
      return { ...state, status: action.payload }
    case "VALIDATE_FORM":
      const errors: TaskFormState["errors"] = {}

      if (!state.title.trim()) {
        errors.title = "Тапсырма атауы міндетті"
      }

      if (!state.description.trim()) {
        errors.description = "Тапсырма сипаттамасы міндетті"
      }

      return { ...state, errors }
    case "RESET_FORM":
      return initialState
    default:
      return state
  }
}

export const useTaskForm = () => {
  const [state, dispatch] = useReducer(taskFormReducer, initialState)

  const setTitle = (title: string) => dispatch({ type: "SET_TITLE", payload: title })
  const setDescription = (description: string) => dispatch({ type: "SET_DESCRIPTION", payload: description })
  const setStatus = (status: string) => dispatch({ type: "SET_STATUS", payload: status })
  const validateForm = () => {
    dispatch({ type: "VALIDATE_FORM" })
    return Object.keys(state.errors).length === 0
  }
  const resetForm = () => dispatch({ type: "RESET_FORM" })

  return {
    title: state.title,
    description: state.description,
    status: state.status,
    errors: state.errors,
    setTitle,
    setDescription,
    setStatus,
    validateForm,
    resetForm,
  }
}
