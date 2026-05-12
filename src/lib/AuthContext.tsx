import React, { createContext, useContext, useEffect, useState } from 'react'

const SESSION_KEY = 'menumaster:session'
const USER_KEY = 'menumaster:user'

interface LocalUser {
  id: string
  email: string
}

interface AuthContextType {
  user: LocalUser | null
  loading: boolean
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  signOut: async () => {},
})

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<LocalUser | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const sessionActive = localStorage.getItem(SESSION_KEY) === 'true'
    if (sessionActive) {
      try {
        const stored = localStorage.getItem(USER_KEY)
        if (stored) {
          setUser(JSON.parse(stored) as LocalUser)
        }
      } catch {
        // ignore parse errors
      }
    }
    setLoading(false)
  }, [])

  const signOut = async () => {
    localStorage.removeItem(SESSION_KEY)
    localStorage.removeItem(USER_KEY)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)

// Helper used by login/signup pages to start a session
export function startSession(email: string): void {
  const user: LocalUser = { id: 'local', email }
  localStorage.setItem(SESSION_KEY, 'true')
  localStorage.setItem(USER_KEY, JSON.stringify(user))
}
