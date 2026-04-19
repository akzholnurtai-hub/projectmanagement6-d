"use client"

import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
import { useContext } from "react"
import { AuthContext } from "./context/AuthContext"
import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard"
import ProjectDetails from "./pages/ProjectDetails"
import Settings from "./pages/Settings"
import NotFound from "./pages/errors/NotFound"
import Unauthorized from "./pages/errors/Unauthorized"
import ServerError from "./pages/errors/ServerError"
import Layout from "./components/Layout"
import AppProviders from "./index"
import DndTest from "./pages/DndTest"

function App() {
  return (
    <AppProviders>
      <AppContent />
    </AppProviders>
  )
}

function AppContent() {
  const { user } = useContext(AuthContext)

  return (
    <Router>
      <Routes>
        <Route path="/login" element={!user ? <Login /> : <Navigate to="/dashboard" />} />

        <Route element={<Layout />}>
          <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/login" />} />
          <Route path="/project/:id" element={user ? <ProjectDetails /> : <Navigate to="/login" />} />
          <Route path="/settings" element={user ? <Settings /> : <Navigate to="/login" />} />
          <Route path="/dnd-test" element={<DndTest />} />
        </Route>

        <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route path="/server-error" element={<ServerError />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  )
}

export default App
