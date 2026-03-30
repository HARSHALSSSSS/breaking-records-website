import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Music,
  Search,
  Filter,
  Play,
  MoreHorizontal,
  Clock,
  BarChart3,
  ExternalLink,
} from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'

interface Song {
  id: string
  title: string
  artist: string
  album: string
  streams: string
  revenue: string
  status: 'published' | 'pending' | 'draft'
  isrc: string
  duration: string
  trend: string
}

const songsData: Song[] = [
  { id: '1', title: 'Midnight Algorithm', artist: 'Neural Beats', album: 'Epoch', streams: '3,234,567', revenue: '$12,450', status: 'published', isrc: 'US-BR1-24-00001', duration: '3:42', trend: '+12%' },
  { id: '2', title: 'Digital Dreams', artist: 'SynthWave AI', album: 'Diffusion', streams: '2,891,234', revenue: '$10,890', status: 'published', isrc: 'US-BR1-24-00002', duration: '4:15', trend: '+8%' },
  { id: '3', title: 'Binary Sunset', artist: 'Code & Keys', album: 'Gradient', streams: '2,145,678', revenue: '$8,230', status: 'published', isrc: 'US-BR1-24-00003', duration: '3:58', trend: '+5%' },
  { id: '4', title: 'Token Flow', artist: 'The Transformers', album: 'Attention', streams: '1,923,456', revenue: '$7,120', status: 'published', isrc: 'US-BR1-24-00004', duration: '3:21', trend: '-2%' },
  { id: '5', title: 'Latent Space', artist: 'Deep House AI', album: 'Embeddings', streams: '1,756,890', revenue: '$6,540', status: 'published', isrc: 'US-BR1-24-00005', duration: '5:33', trend: '+15%' },
  { id: '6', title: 'Backpropagation', artist: 'Neural Beats', album: 'Epoch', streams: '1,456,123', revenue: '$5,670', status: 'published', isrc: 'US-BR1-24-00006', duration: '4:02', trend: '+3%' },
  { id: '7', title: 'Softmax Groove', artist: 'The Transformers', album: 'Attention', streams: '1,234,567', revenue: '$4,890', status: 'published', isrc: 'US-BR1-24-00007', duration: '3:45', trend: '+7%' },
  { id: '8', title: 'Loss Function', artist: 'Code & Keys', album: 'TBD', streams: '0', revenue: '$0', status: 'draft', isrc: 'US-BR1-26-00008', duration: '4:10', trend: '-' },
  { id: '9', title: 'Overfitting', artist: 'Deep House AI', album: 'Embeddings', streams: '234,567', revenue: '$920', status: 'pending', isrc: 'US-BR1-26-00009', duration: '6:20', trend: 'new' },
]

const statusColor = (s: string) => {
  if (s === 'published') return 'success' as const
  if (s === 'pending') return 'warning' as const
  return 'secondary' as const
}

export default function Songs() {
  const [search, setSearch] = useState('')
  const [tab, setTab] = useState('all')

  const filtered = songsData.filter(s => {
    const matchesSearch = s.title.toLowerCase().includes(search.toLowerCase()) || s.artist.toLowerCase().includes(search.toLowerCase())
    if (tab === 'all') return matchesSearch
    return matchesSearch && s.status === tab
  })

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">Songs</h1>
        <p className="text-[13px] text-[var(--muted-foreground)]">Monitor and manage your catalog</p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
        {[
          { label: 'Total Songs', value: songsData.length, icon: Music, color: '' },
          { label: 'Published', value: songsData.filter(s => s.status === 'published').length, icon: Play, color: 'text-emerald-600' },
          { label: 'Pending', value: songsData.filter(s => s.status === 'pending').length, icon: Clock, color: 'text-amber-600' },
          { label: 'Total Revenue', value: '$56,720', icon: BarChart3, color: '' },
        ].map((s, i) => (
          <Card key={i}>
            <CardContent className="flex items-center gap-3 p-4">
              <s.icon className={cn('h-4 w-4 text-[var(--muted-foreground)]', s.color)} strokeWidth={1.8} />
              <div>
                <p className="text-lg font-semibold">{s.value}</p>
                <p className="text-[11px] text-[var(--muted-foreground)]">{s.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="text-[13px] font-semibold">Song Catalog</CardTitle>
              <CardDescription className="text-xs">All tracks across your label</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--muted-foreground)]" />
                <Input placeholder="Search songs..." className="pl-9 w-56 h-8 text-xs" value={search} onChange={e => setSearch(e.target.value)} />
              </div>
              <Button variant="outline" size="icon" className="h-8 w-8">
                <Filter className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={tab} onValueChange={setTab}>
            <TabsList>
              <TabsTrigger value="all">All ({songsData.length})</TabsTrigger>
              <TabsTrigger value="published">Published</TabsTrigger>
              <TabsTrigger value="pending">Pending</TabsTrigger>
              <TabsTrigger value="draft">Drafts</TabsTrigger>
            </TabsList>
            <TabsContent value={tab}>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[var(--border)] text-left text-[11px] font-medium uppercase tracking-wider text-[var(--muted-foreground)]">
                      <th className="pb-3 pr-4">#</th>
                      <th className="pb-3 pr-4">Title</th>
                      <th className="pb-3 pr-4">ISRC</th>
                      <th className="pb-3 pr-4">Duration</th>
                      <th className="pb-3 pr-4">Streams</th>
                      <th className="pb-3 pr-4">Revenue</th>
                      <th className="pb-3 pr-4">Trend</th>
                      <th className="pb-3 pr-4">Status</th>
                      <th className="pb-3"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((song, i) => (
                      <tr key={song.id} className="border-b border-[var(--border)] last:border-0 hover:bg-black/[0.02] transition-colors">
                        <td className="py-3 pr-4 text-[12px] text-[var(--muted-foreground)]">{i + 1}</td>
                        <td className="py-3 pr-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--muted)]">
                              <Music className="h-3.5 w-3.5 text-[var(--muted-foreground)]" strokeWidth={1.5} />
                            </div>
                            <div>
                              <p className="text-[13px] font-medium">{song.title}</p>
                              <p className="text-[11px] text-[var(--muted-foreground)]">{song.artist} · {song.album}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 pr-4 text-[11px] font-mono text-[var(--muted-foreground)]">{song.isrc}</td>
                        <td className="py-3 pr-4 text-[12px] text-[var(--muted-foreground)]">{song.duration}</td>
                        <td className="py-3 pr-4 text-[13px] font-medium">{song.streams}</td>
                        <td className="py-3 pr-4 text-[13px] font-medium">{song.revenue}</td>
                        <td className="py-3 pr-4">
                          <span className={cn('text-[12px] font-medium', song.trend.startsWith('+') ? 'text-emerald-600' : song.trend.startsWith('-') ? 'text-red-500' : 'text-[var(--muted-foreground)]')}>
                            {song.trend}
                          </span>
                        </td>
                        <td className="py-3 pr-4">
                          <Badge variant={statusColor(song.status)} className="text-[10px]">{song.status}</Badge>
                        </td>
                        <td className="py-3">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-7 w-7">
                                <MoreHorizontal className="h-3.5 w-3.5" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem><BarChart3 className="h-3.5 w-3.5" /> View Analytics</DropdownMenuItem>
                              <DropdownMenuItem><ExternalLink className="h-3.5 w-3.5" /> Open in Spotify</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filtered.length === 0 && (
                  <div className="flex flex-col items-center justify-center py-12 text-[var(--muted-foreground)]">
                    <Music className="mb-2 h-6 w-6" strokeWidth={1.5} />
                    <p className="text-[13px]">No songs found</p>
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
