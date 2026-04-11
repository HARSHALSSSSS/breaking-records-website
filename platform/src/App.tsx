import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from '@/context/AuthContext'
import { SidebarProvider } from '@/context/SidebarContext'
import { AppLayout } from '@/components/layout/AppLayout'
import Landing from '@/pages/Landing'
import Dashboard from '@/pages/Dashboard'
import Songs from '@/pages/Songs'
import Releases from '@/pages/Releases'
import Analytics from '@/pages/Analytics'
import Chat from '@/pages/Chat'
import Royalties from '@/pages/Royalties'
import Drive from '@/pages/Drive'
import Settings from '@/pages/Settings'

function AppRoutes() {
  return (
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
