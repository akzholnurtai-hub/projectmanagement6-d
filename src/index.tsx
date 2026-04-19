"use client"

import type React from "react"
import { Provider } from "react-redux"
import { store } from "./store/store"
import { AuthProvider } from "./context/AuthContext"
import { ThemeProvider } from "./context/ThemeContext"
import { LanguageProvider } from "./context/LanguageContext"
import "./index.css"

// React 18 Strict Mode-да react-beautiful-dnd мәселелерін шешу үшін
// StrictMode-ды өшіреміз
export default function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <AuthProvider>
        <ThemeProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </AuthProvider>
    </Provider>
  )
}
