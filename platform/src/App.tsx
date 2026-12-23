import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from '@/context/AuthContext'
import { SidebarProvider } from '@/context/SidebarContext'
import { AppLayout } from '@/components/layout/AppLayout'
import Landing from '@/pages/Landing'

// Dashboard pages load on demand so visitors to the public site don't download them
const Dashboard = lazy(() => import('@/pages/Dashboard'))
const Songs = lazy(() => import('@/pages/Songs'))
const Releases = lazy(() => import('@/pages/Releases'))
const Analytics = lazy(() => import('@/pages/Analytics'))
const Chat = lazy(() => import('@/pages/Chat'))
const Royalties = lazy(() => import('@/pages/Royalties'))
const Drive = lazy(() => import('@/pages/Drive'))
const Settings = lazy(() => import('@/pages/Settings'))

function AppRoutes() {
  return (
    <Suspense fallback={null}>
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route
        element={
          <SidebarProvider>
            <AppLayout />
          </SidebarProvider>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/songs" element={<Songs />} />
        <Route path="/releases" element={<Releases />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/royalties" element={<Royalties />} />
        <Route path="/drive" element={<Drive />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    </Suspense>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  )
}
