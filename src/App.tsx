import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './lib/AuthContext'
import { isSupabaseConfigured } from './lib/supabase'
import SetupInstructions from './components/SetupInstructions'

// Pages
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import DashboardLayout from './pages/dashboard/DashboardLayout'
import DashboardHome from './pages/dashboard/DashboardHome'
import MenuManager from './pages/dashboard/MenuManager'
import Analytics from './pages/dashboard/Analytics'
import Settings from './pages/dashboard/Settings'
import PublicMenu from './pages/PublicMenu'

const BASE = '/looking-for-an-experienced-web-0a39'

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full" />
      </div>
    )
  }

  if (!user) {
    return <Navigate to={`${BASE}/login`} replace />
  }

  return <>{children}</>
}

const AppRoutes: React.FC = () => {
  if (!isSupabaseConfigured()) {
    return <SetupInstructions />
  }

  return (
    <Routes>
      <Route path={`${BASE}/`} element={<LandingPage />} />
      <Route path={`${BASE}`} element={<LandingPage />} />
      <Route path={`${BASE}/login`} element={<LoginPage />} />
      <Route path={`${BASE}/signup`} element={<SignupPage />} />
      <Route path={`${BASE}/menu/:slug`} element={<PublicMenu />} />
      <Route
        path={`${BASE}/dashboard`}
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardHome />} />
        <Route path="menu" element={<MenuManager />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<Navigate to={`${BASE}/`} replace />} />
    </Routes>
  )
}

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
