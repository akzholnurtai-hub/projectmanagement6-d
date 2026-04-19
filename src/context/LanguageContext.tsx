"use client"

import { createContext, useState, useEffect, type ReactNode } from "react"

type LanguageType = "en" | "ru"

interface Translations {
  [key: string]: {
    [key: string]: string
  }
}

const translations: Translations = {
  en: {
    dashboard: "Dashboard",
    projects: "Projects",
    tasks: "Tasks",
    settings: "Settings",
    login: "Login",
    logout: "Logout",
    theme: "Theme",
    language: "Language",
    darkMode: "Dark Mode",
    lightMode: "Light Mode",
    english: "English",
    russian: "Russian",
    profile: "Profile",
    name: "Name",
    role: "Role",
    email: "Email",
    location: "Location",
    search: "Search projects...",
    back: "Back",
    status: "Status",
    planned: "Planned",
    active: "Active",
    inProgress: "In Progress",
    completed: "Completed",
    dropTasksHere: "Drop tasks here",
    password: "Password",
    fillAllFields: "Please fill in all fields",
    invalidCredentials: "Invalid email or password",
    loginError: "Error during login",
    testAccount: "For testing: dimash.kudaibergen@example.kz",
    testPassword: "Any text as password",
    pageNotFound: "Page Not Found",
    pageNotFoundDesc: "The page you are looking for does not exist or has been removed.",
    unauthorized: "Unauthorized",
    unauthorizedDesc: "You do not have permission to access this page.",
    serverError: "Server Error",
    serverErrorDesc: "An error occurred on the server. Please try again later.",
    returnToHome: "Return to Home",
    goToLogin: "Go to Login",
    loading: "Loading...",
    projectNotFound: "Project not found",
    addNewTask: "Add New Task",
    taskTitle: "Task Title",
    taskDescription: "Task Description",
    enterTaskTitle: "Enter task title",
    enterTaskDescription: "Enter task description (optional)",
    cancel: "Cancel",
    addTask: "Add Task",
    taskTitleRequired: "Task title is required",
    projectManagement: "Project Management",
    addTaskToProject: "Add Task to Project",
  },
  ru: {
    dashboard: "Панель управления",
    projects: "Проекты",
    tasks: "Задачи",
    settings: "Настройки",
    login: "Вход",
    logout: "Выход",
    theme: "Тема",
    language: "Язык",
    darkMode: "Темная тема",
    lightMode: "Светлая тема",
    english: "Английский",
    russian: "Русский",
    profile: "Профиль",
    name: "Имя",
    role: "Роль",
    email: "Эл. почта",
    location: "Местоположение",
    search: "Поиск проектов...",
    back: "Назад",
    status: "Статус",
    planned: "Запланировано",
    active: "Активно",
    inProgress: "В процессе",
    completed: "Завершено",
    dropTasksHere: "Перетащите задачи сюда",
    password: "Пароль",
    fillAllFields: "Пожалуйста, заполните все поля",
    invalidCredentials: "Неверный email или пароль",
    loginError: "Ошибка при входе",
    testAccount: "Для тестирования: dimash.kudaibergen@example.kz",
    testPassword: "Любой текст в качестве пароля",
    pageNotFound: "Страница не найдена",
    pageNotFoundDesc: "Страница, которую вы ищете, не существует или была удалена.",
    unauthorized: "Нет доступа",
    unauthorizedDesc: "У вас нет разрешения на доступ к этой странице.",
    serverError: "Ошибка сервера",
    serverErrorDesc: "На сервере произошла ошибка. Пожалуйста, повторите попытку позже.",
    returnToHome: "Вернуться на главную",
    goToLogin: "Перейти к входу",
    loading: "Загрузка...",
    projectNotFound: "Проект не найден",
    addNewTask: "Добавить новую задачу",
    taskTitle: "Название задачи",
    taskDescription: "Описание задачи",
    enterTaskTitle: "Введите название задачи",
    enterTaskDescription: "Введите описание задачи (необязательно)",
    cancel: "Отмена",
    addTask: "Добавить задачу",
    taskTitleRequired: "Название задачи обязательно",
    projectManagement: "Управление проектами",
    addTaskToProject: "Добавить задачу в проект",
  },
}

interface LanguageContextType {
  language: LanguageType
  setLanguage: (lang: LanguageType) => void
  t: (key: string) => string
}

export const LanguageContext = createContext<LanguageContextType>({
  language: "en",
  setLanguage: () => {},
  t: () => "",
})

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<LanguageType>("en")

  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") as LanguageType
    if (savedLanguage && (savedLanguage === "en" || savedLanguage === "ru")) {
      setLanguage(savedLanguage)
    }
  }, [])

  const changeLanguage = (lang: LanguageType) => {
    setLanguage(lang)
    localStorage.setItem("language", lang)
    console.log("Language changed to:", lang)
  }

  const t = (key: string): string => {
    if (!translations[language]) {
      console.warn(`Translation for language "${language}" not found`)
      return key
    }

    if (!translations[language][key]) {
      console.warn(`Translation for key "${key}" in language "${language}" not found`)
      return key
    }

    return translations[language][key]
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage: changeLanguage, t }}>{children}</LanguageContext.Provider>
  )
}
