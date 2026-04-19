"use client"

import { createContext, useState, useEffect, type ReactNode } from "react"
import usersData from "../data/users.json"

interface User {
  id: number
  name: string
  role: string
  email: string
  location: string
  authenticated: boolean
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
}

export const AuthContext = createContext<AuthContextType>({
  user: null,
  login: async () => false,
  logout: () => {},
})

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const storedUser = localStorage.getItem("user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    // Бұл жерде шын мәнінде API-ға сұраныс жасар едік
    // Бірақ қазір тек мысал үшін жергілікті деректерді қолданамыз
    const foundUser = usersData.find((u) => u.email === email && u.authenticated)

    if (foundUser) {
      setUser(foundUser)
      localStorage.setItem("user", JSON.stringify(foundUser))
      return true
    }
    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("user")
  }

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>
}
