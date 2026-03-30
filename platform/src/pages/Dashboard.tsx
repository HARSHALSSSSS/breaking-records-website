import { useState, useRef, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  Music,
  DollarSign,
  TrendingUp,
  Users,
  Play,
  ArrowUpRight,
  Disc3,
  Send,
  Copy,
  RotateCcw,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { cn } from '@/lib/utils'
import { getAiChatResponse } from '@/lib/ai-chat'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts'

const statsCards = [
  { title: 'Total Streams', value: '12.4M', change: '+18.2%', icon: Play },
  { title: 'Revenue', value: '$284,320', change: '+12.5%', icon: DollarSign },
  { title: 'Active Songs', value: '147', change: '+8', icon: Music },
  { title: 'Monthly Listeners', value: '890K', change: '+24.1%', icon: Users },
]

const streamData = [
  { name: 'Jan', streams: 820000 },
  { name: 'Feb', streams: 932000 },
  { name: 'Mar', streams: 1101000 },
  { name: 'Apr', streams: 1234000 },
  { name: 'May', streams: 1390000 },
  { name: 'Jun', streams: 1480000 },
  { name: 'Jul', streams: 1520000 },
  { name: 'Aug', streams: 1610000 },
  { name: 'Sep', streams: 1890000 },
  { name: 'Oct', streams: 2100000 },
  { name: 'Nov', streams: 2340000 },
  { name: 'Dec', streams: 2580000 },
]

const platformData = [
  { name: 'Spotify', streams: 5200000 },
  { name: 'Apple Music', streams: 3100000 },
  { name: 'YouTube', streams: 2400000 },
  { name: 'Amazon', streams: 980000 },
  { name: 'Tidal', streams: 420000 },
]

const topSongs = [
  { title: 'Midnight Algorithm', artist: 'Neural Beats', streams: '3.2M', trend: '+12%' },
  { title: 'Digital Dreams', artist: 'SynthWave AI', streams: '2.8M', trend: '+8%' },
  { title: 'Binary Sunset', artist: 'Code & Keys', streams: '2.1M', trend: '+5%' },
  { title: 'Token Flow', artist: 'The Transformers', streams: '1.9M', trend: '-2%' },
  { title: 'Latent Space', artist: 'Deep House AI', streams: '1.7M', trend: '+15%' },
]

const recentReleases = [
  { title: 'Epoch', artist: 'Neural Beats', date: 'Mar 10, 2026', type: 'Album' },
  { title: 'Diffusion', artist: 'SynthWave AI', date: 'Mar 7, 2026', type: 'Single' },
  { title: 'Gradient', artist: 'Code & Keys', date: 'Mar 1, 2026', type: 'EP' },
]

// AI Chat types
interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
}

function ChatPanel() {
  const { user } = useAuth()
  const [messages, setMessages] = useState<Message[]>([
    { id: '0', role: 'assistant', content: "Hey — I'm your Breaking Records assistant. Ask me about streams, revenue, songs, releases, royalties, or anything else." },
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isTyping])

  const sendMessage = async (content: string) => {
    if (!content.trim() || isTyping) return
    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: content.trim() }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setIsTyping(true)

    const history = messages.filter(m => m.id !== '0').map(m => ({ role: m.role, content: m.content }))
    const response = await getAiChatResponse(content, history)

    const aiMsg: Message = { id: (Date.now() + 1).toString(), role: 'assistant', content: response }
    setMessages(prev => [...prev, aiMsg])
    setIsTyping(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage(input)
    }
  }

  const quickPrompts = [
    'Show streaming analytics',
    'Revenue breakdown',
    'Upcoming releases',
    'ASCAP royalty status',
  ]

  return (
    <Card className="flex flex-col h-[520px]">
      <CardHeader className="pb-3">
        <CardTitle className="text-[13px] font-semibold">Assistant</CardTitle>
        <CardDescription className="text-xs">Ask about your label data</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col overflow-hidden p-0 px-6 pb-4">
        {/* Messages */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto pr-1 mb-3">
          <div className="flex flex-col gap-4">
            {messages.map(msg => (
              <div key={msg.id} className={cn('flex gap-2.5', msg.role === 'user' && 'flex-row-reverse')}>
                <Avatar className="h-6 w-6 shrink-0 mt-0.5">
                  <AvatarFallback className={cn(
                    'text-[10px]',
                    msg.role === 'assistant' ? 'bg-[var(--foreground)] text-white' : 'bg-[var(--muted)]'
                  )}>
                    {msg.role === 'assistant' ? (
                      <img src="/logo.png" alt="BR" className="h-4 w-4 object-contain invert" />
                    ) : (
                      user?.name?.charAt(0) || 'U'
                    )}
                  </AvatarFallback>
                </Avatar>
                <div className={cn('max-w-[85%] flex flex-col gap-1', msg.role === 'user' && 'items-end')}>
                  <div className={cn(
                    'rounded-2xl px-3 py-2 text-[13px] leading-relaxed',
                    msg.role === 'assistant'
                      ? 'bg-[var(--muted)] text-[var(--foreground)]'
                      : 'bg-[var(--foreground)] text-white'
                  )}>
                    <div className="whitespace-pre-wrap">{msg.content}</div>
                  </div>
                  {msg.role === 'assistant' && msg.id !== '0' && (
                    <div className="flex items-center gap-0.5 px-1">
                      <button className="p-1 rounded-md hover:bg-black/[0.04] text-[var(--muted-foreground)]" onClick={() => navigator.clipboard.writeText(msg.content)}>
                        <Copy className="h-3 w-3" />
                      </button>
                      <button className="p-1 rounded-md hover:bg-black/[0.04] text-[var(--muted-foreground)]">
                        <RotateCcw className="h-3 w-3" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex gap-2.5">
                <Avatar className="h-6 w-6 shrink-0 mt-0.5">
                  <AvatarFallback className="bg-[var(--foreground)] text-white text-[10px]">
                    <img src="/logo.png" alt="BR" className="h-4 w-4 object-contain invert" />
                  </AvatarFallback>
                </Avatar>
                <div className="rounded-2xl bg-[var(--muted)] px-3 py-2.5">
                  <div className="flex gap-1">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--muted-foreground)]" style={{ animationDelay: '0ms' }} />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--muted-foreground)]" style={{ animationDelay: '150ms' }} />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--muted-foreground)]" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Quick prompts when no conversation yet */}
          {messages.length <= 1 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {quickPrompts.map((q, i) => (
                <button
                  key={i}
                  onClick={() => sendMessage(q)}
                  className="rounded-full border border-[var(--border)] bg-white/60 px-3 py-1 text-[11px] text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Input */}
        <div className="flex items-end gap-2 rounded-xl border border-[var(--border)] bg-white/60 backdrop-blur-sm p-1.5">
          <textarea
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask anything..."
            className="min-h-[32px] max-h-[80px] flex-1 resize-none bg-transparent px-2 py-1.5 text-[13px] outline-none placeholder:text-[var(--muted-foreground)]"
            rows={1}
          />
          <Button
            size="icon"
            className="h-7 w-7 shrink-0 rounded-lg"
            disabled={!input.trim() || isTyping}
            onClick={() => sendMessage(input)}
          >
            <Send className="h-3.5 w-3.5" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export default function Dashboard() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-[13px] text-[var(--muted-foreground)]">Your label at a glance</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {statsCards.map(stat => (
          <Card key={stat.title}>
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <stat.icon className="h-4 w-4 text-[var(--muted-foreground)]" strokeWidth={1.8} />
                <span className="flex items-center gap-0.5 text-[11px] font-medium text-emerald-600">
                  <ArrowUpRight className="h-3 w-3" />
                  {stat.change}
                </span>
              </div>
              <p className="text-2xl font-semibold tracking-tight">{stat.value}</p>
              <p className="text-[11px] text-[var(--muted-foreground)] mt-0.5">{stat.title}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts + Chat Row */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Stream Growth */}
        <Card className="lg:col-span-5">
          <CardHeader className="pb-2">
            <CardTitle className="text-[13px] font-semibold">Stream Growth</CardTitle>
            <CardDescription className="text-xs">Monthly streams, all platforms</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={streamData}>
                  <defs>
                    <linearGradient id="streamGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1a1a1a" stopOpacity={0.08} />
                      <stop offset="95%" stopColor="#1a1a1a" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" />
                  <XAxis dataKey="name" stroke="#adb5bd" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="#adb5bd" fontSize={11} tickLine={false} axisLine={false} tickFormatter={v => `${(v / 1000000).toFixed(1)}M`} />
                  <Tooltip
                    contentStyle={{ backgroundColor: 'white', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '10px', fontSize: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}
                    formatter={(value: number) => [`${(value / 1000000).toFixed(2)}M`, 'Streams']}
                  />
                  <Area type="monotone" dataKey="streams" stroke="#1a1a1a" fill="url(#streamGradient)" strokeWidth={1.5} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Platform Distribution */}
        <Card className="lg:col-span-3">
          <CardHeader className="pb-2">
            <CardTitle className="text-[13px] font-semibold">Platforms</CardTitle>
            <CardDescription className="text-xs">Streams by platform</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={platformData} layout="vertical" barSize={18}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" horizontal={false} />
                  <XAxis type="number" stroke="#adb5bd" fontSize={11} tickLine={false} axisLine={false} tickFormatter={v => `${(v / 1000000).toFixed(0)}M`} />
                  <YAxis type="category" dataKey="name" stroke="#adb5bd" fontSize={11} tickLine={false} axisLine={false} width={75} />
                  <Tooltip
                    contentStyle={{ backgroundColor: 'white', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '10px', fontSize: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}
                    formatter={(value: number) => [`${(value / 1000000).toFixed(2)}M`, 'Streams']}
                  />
                  <Bar dataKey="streams" fill="#1a1a1a" radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* AI Chat Panel */}
        <div className="lg:col-span-4">
          <ChatPanel />
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Top Songs */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <div>
              <CardTitle className="text-[13px] font-semibold">Top Songs</CardTitle>
              <CardDescription className="text-xs">Best performing tracks</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="text-xs" onClick={() => navigate('/songs')}>
              View all
            </Button>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-2.5">
              {topSongs.map((song, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="w-5 text-center text-[12px] font-medium text-[var(--muted-foreground)]">{i + 1}</span>
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--muted)]">
                    <Music className="h-4 w-4 text-[var(--muted-foreground)]" strokeWidth={1.5} />
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <p className="truncate text-[13px] font-medium">{song.title}</p>
                    <p className="truncate text-[11px] text-[var(--muted-foreground)]">{song.artist}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[13px] font-medium">{song.streams}</p>
                    <p className={cn('text-[11px]', song.trend.startsWith('+') ? 'text-emerald-600' : 'text-red-500')}>
                      {song.trend}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Releases */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <div>
              <CardTitle className="text-[13px] font-semibold">Recent Releases</CardTitle>
              <CardDescription className="text-xs">Latest drops</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="text-xs" onClick={() => navigate('/releases')}>
              View all
            </Button>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-3">
              {recentReleases.map((release, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--muted)]">
                    <Disc3 className="h-5 w-5 text-[var(--muted-foreground)]" strokeWidth={1.5} />
                  </div>
                  <div className="flex-1">
                    <p className="text-[13px] font-medium">{release.title}</p>
                    <p className="text-[11px] text-[var(--muted-foreground)]">{release.artist}</p>
                  </div>
                  <div className="text-right">
                    <Badge variant="outline" className="text-[10px]">{release.type}</Badge>
                    <p className="mt-1 text-[11px] text-[var(--muted-foreground)]">{release.date}</p>
                  </div>
                </div>
              ))}
              <Button variant="outline" className="mt-1 w-full text-xs gap-2" onClick={() => navigate('/releases')}>
                <TrendingUp className="h-3.5 w-3.5" />
                View all releases
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
