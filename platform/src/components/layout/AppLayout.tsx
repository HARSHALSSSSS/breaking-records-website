import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { useSidebar } from '@/context/SidebarContext'
import { cn } from '@/lib/utils'

export function AppLayout() {
  const { collapsed } = useSidebar()

  return (
    <div className="flex min-h-screen bg-[var(--background)]">
      <Sidebar />
      <main
        className={cn(
          'flex-1 transition-all duration-300 ease-in-out',
          collapsed ? 'ml-[var(--sidebar-collapsed-width)]' : 'ml-[var(--sidebar-width)]'
        )}
      >
        <div className="h-full p-5">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
