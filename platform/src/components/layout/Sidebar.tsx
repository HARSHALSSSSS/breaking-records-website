import { useLocation, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  Music,
  Disc3,
  BarChart3,
  MessageSquare,
  FileText,
  FolderOpen,
  Settings,
  PanelLeftClose,
  PanelLeft,
  LogOut,
  ChevronDown,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useSidebar } from '@/context/SidebarContext'
import { useAuth } from '@/context/AuthContext'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useState } from 'react'

const navItems = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
  { label: 'Songs', icon: Music, path: '/songs' },
  { label: 'Releases', icon: Disc3, path: '/releases' },
  { label: 'Analytics', icon: BarChart3, path: '/analytics' },
  { label: 'Chat', icon: MessageSquare, path: '/chat' },
  { label: 'Royalties', icon: FileText, path: '/royalties' },
  { label: 'Drive', icon: FolderOpen, path: '/drive' },
  { label: 'Settings', icon: Settings, path: '/settings' },
]

const recentChats = [
  'Revenue breakdown Q1',
  'Top performing songs',
  'ASCAP royalty lookup',
  'Release schedule planning',
]

export function Sidebar() {
  const { collapsed, toggle } = useSidebar()
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [showChats, setShowChats] = useState(true)

  return (
    <TooltipProvider delayDuration={0}>
      <aside
        className={cn(
          'fixed left-0 top-0 z-40 flex h-screen flex-col border-r border-[var(--border)] bg-white/80 backdrop-blur-2xl transition-all duration-300 ease-in-out',
          collapsed ? 'w-[var(--sidebar-collapsed-width)]' : 'w-[var(--sidebar-width)]'
        )}
      >
        {/* Header */}
        <div className={cn(
          'flex h-14 items-center border-b border-[var(--border)] px-3',
          collapsed ? 'justify-center' : 'justify-between'
        )}>
          {!collapsed && (
            <div className="flex items-center gap-2.5 overflow-hidden">
              <img src="/logo.png" alt="Breaking Records" className="h-8 w-8 shrink-0 object-contain" />
              <div className="flex flex-col overflow-hidden">
                <span className="truncate text-sm font-semibold tracking-tight">Breaking Records</span>
              </div>
            </div>
          )}
          {collapsed && (
            <img src="/logo.png" alt="BR" className="h-7 w-7 object-contain" />
          )}
          {!collapsed && (
            <Button variant="ghost" size="icon" onClick={toggle} className="h-8 w-8 shrink-0">
              <PanelLeftClose className="h-4 w-4" />
            </Button>
          )}
        </div>

        {collapsed && (
          <div className="flex justify-center p-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={toggle} className="h-8 w-8">
                  <PanelLeft className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="right">Expand sidebar</TooltipContent>
            </Tooltip>
          </div>
        )}

        <Separator />

        {/* Navigation */}
        <ScrollArea className="flex-1">
          <nav className="flex flex-col gap-0.5 p-2">
            {navItems.map(item => {
              const isActive = item.path === '/' ? location.pathname === '/' : location.pathname.startsWith(item.path)
              return (
                <Tooltip key={item.path}>
                  <TooltipTrigger asChild>
                    <button
                      onClick={() => navigate(item.path)}
                      className={cn(
                        'flex items-center gap-3 rounded-xl px-3 py-2 text-[13px] font-medium transition-all duration-100',
                        'hover:bg-black/[0.04]',
                        isActive
                          ? 'bg-black/[0.06] text-[var(--foreground)]'
                          : 'text-[var(--muted-foreground)]',
                        collapsed && 'justify-center px-0'
                      )}
                    >
                      <item.icon className="h-[18px] w-[18px] shrink-0" strokeWidth={1.8} />
                      {!collapsed && <span className="truncate">{item.label}</span>}
                    </button>
                  </TooltipTrigger>
                  {collapsed && <TooltipContent side="right">{item.label}</TooltipContent>}
                </Tooltip>
              )
            })}
          </nav>

          {/* Recent Chats Section */}
          {!collapsed && (
            <div className="px-2 pb-2">
              <Separator className="mb-2" />
              <button
                onClick={() => setShowChats(s => !s)}
                className="flex w-full items-center gap-2 rounded-xl px-3 py-1.5 text-[11px] font-medium uppercase tracking-wider text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
              >
                <span>Recent Chats</span>
                <ChevronDown className={cn('ml-auto h-3 w-3 transition-transform', !showChats && '-rotate-90')} />
              </button>
              {showChats && (
                <div className="mt-1 flex flex-col gap-0.5">
                  {recentChats.map((chat, i) => (
                    <button
                      key={i}
                      onClick={() => navigate(`/chat?q=${encodeURIComponent(chat)}`)}
                      className="truncate rounded-xl px-3 py-1.5 text-left text-xs text-[var(--muted-foreground)] hover:bg-black/[0.04] hover:text-[var(--foreground)] transition-colors"
                    >
                      {chat}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </ScrollArea>

        <Separator />

        {/* Footer */}
        <div className={cn('p-2', collapsed && 'flex flex-col items-center gap-1')}>
          {!collapsed ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex w-full items-center gap-3 rounded-xl px-2 py-2 hover:bg-black/[0.04] transition-colors">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="text-xs bg-[var(--foreground)] text-white">
                      {user?.name?.split(' ').map(n => n[0]).join('') || 'BR'}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col overflow-hidden text-left">
                    <span className="truncate text-[13px] font-medium">{user?.name}</span>
                    <span className="truncate text-[10px] text-[var(--muted-foreground)]">{user?.email}</span>
                  </div>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" side="top" className="w-56">
                <DropdownMenuLabel>Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => navigate('/settings')}>
                  <Settings className="h-4 w-4" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout} className="text-red-600 focus:text-red-600">
                  <LogOut className="h-4 w-4" />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={logout} className="h-8 w-8">
                  <LogOut className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="right">Log out</TooltipContent>
            </Tooltip>
          )}
        </div>
      </aside>
    </TooltipProvider>
  )
}
