import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'

interface User {
  id: string
  name: string
  email: string
  role: string
  avatar?: string
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const DEMO_USER: User = {
  id: '1',
  name: 'Izaan Ali',
  email: 'izaan@breakingrecords.ai',
  role: 'Admin',
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('br_user')
    if (stored) return JSON.parse(stored)
    // Auto-login with demo user (gate is on the landing page)
    localStorage.setItem('br_user', JSON.stringify(DEMO_USER))
    return DEMO_USER
  })

  const login = useCallback(async (email: string, _password: string) => {
    await new Promise(r => setTimeout(r, 800))
    if (email) {
      const u = { ...DEMO_USER, email }
      setUser(u)
      localStorage.setItem('br_user', JSON.stringify(u))
      return true
    }
    return false
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    localStorage.removeItem('br_user')
    // Redirect back to landing page
    window.location.href = 'http://localhost:8080'
  }, [])

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
