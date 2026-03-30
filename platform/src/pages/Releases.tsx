import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Disc3,
  Search,
  Plus,
  Calendar,
  Music,
  ExternalLink,
  MoreHorizontal,
} from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useState } from 'react'

interface Release {
  id: string
  title: string
  artist: string
  type: 'Album' | 'EP' | 'Single'
  tracks: number
  releaseDate: string
  status: 'released' | 'scheduled' | 'draft'
  upc: string
  streams: string
}

const releasesData: Release[] = [
  { id: '1', title: 'Epoch', artist: 'Neural Beats', type: 'Album', tracks: 12, releaseDate: '2025-11-15', status: 'released', upc: '0123456789012', streams: '8.4M' },
  { id: '2', title: 'Diffusion', artist: 'SynthWave AI', type: 'Single', tracks: 1, releaseDate: '2026-03-07', status: 'released', upc: '0123456789013', streams: '2.8M' },
  { id: '3', title: 'Gradient', artist: 'Code & Keys', type: 'EP', tracks: 5, releaseDate: '2026-03-01', status: 'released', upc: '0123456789014', streams: '4.1M' },
  { id: '4', title: 'Attention', artist: 'The Transformers', type: 'Album', tracks: 10, releaseDate: '2026-01-20', status: 'released', upc: '0123456789015', streams: '5.2M' },
  { id: '5', title: 'Embeddings', artist: 'Deep House AI', type: 'EP', tracks: 6, releaseDate: '2026-02-01', status: 'released', upc: '0123456789016', streams: '3.5M' },
  { id: '6', title: 'Inference', artist: 'Neural Beats', type: 'Single', tracks: 1, releaseDate: '2026-04-01', status: 'scheduled', upc: '0123456789017', streams: '-' },
  { id: '7', title: 'Hallucination', artist: 'SynthWave AI', type: 'Album', tracks: 14, releaseDate: '2026-05-15', status: 'scheduled', upc: '0123456789018', streams: '-' },
  { id: '8', title: 'Fine-Tune', artist: 'Code & Keys', type: 'EP', tracks: 4, releaseDate: 'TBD', status: 'draft', upc: 'TBD', streams: '-' },
]

const statusColor = (s: string) => {
  if (s === 'released') return 'success' as const
  if (s === 'scheduled') return 'warning' as const
  return 'secondary' as const
}

export default function Releases() {
  const [search, setSearch] = useState('')
  const [tab, setTab] = useState('all')

  const filtered = releasesData.filter(r => {
    const matchesSearch = r.title.toLowerCase().includes(search.toLowerCase()) || r.artist.toLowerCase().includes(search.toLowerCase())
    if (tab === 'all') return matchesSearch
    return matchesSearch && r.status === tab
  })

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Releases</h1>
          <p className="text-[13px] text-[var(--muted-foreground)]">Manage albums, EPs, and singles</p>
        </div>
        <Button size="sm" className="gap-2 text-xs">
          <Plus className="h-3.5 w-3.5" />
          New Release
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="text-[13px] font-semibold">Release Catalog</CardTitle>
              <CardDescription className="text-xs">All releases from Breaking Records</CardDescription>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--muted-foreground)]" />
              <Input placeholder="Search releases..." className="pl-9 w-56 h-8 text-xs" value={search} onChange={e => setSearch(e.target.value)} />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={tab} onValueChange={setTab}>
            <TabsList>
              <TabsTrigger value="all">All ({releasesData.length})</TabsTrigger>
              <TabsTrigger value="released">Released</TabsTrigger>
              <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
              <TabsTrigger value="draft">Drafts</TabsTrigger>
            </TabsList>
            <TabsContent value={tab}>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filtered.map(release => (
                  <Card key={release.id} className="overflow-hidden transition-all hover:shadow-md">
                    <div className="flex h-36 items-center justify-center bg-[var(--muted)]">
                      <Disc3 className="h-12 w-12 text-[var(--muted-foreground)]" strokeWidth={1} />
                    </div>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="overflow-hidden">
                          <p className="truncate text-[13px] font-semibold">{release.title}</p>
                          <p className="truncate text-[11px] text-[var(--muted-foreground)]">{release.artist}</p>
                        </div>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-6 w-6 shrink-0">
                              <MoreHorizontal className="h-3.5 w-3.5" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem><ExternalLink className="h-3.5 w-3.5" /> View Details</DropdownMenuItem>
                            <DropdownMenuItem><Music className="h-3.5 w-3.5" /> View Tracks</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                      <div className="mt-2.5 flex items-center gap-1.5 flex-wrap">
                        <Badge variant="outline" className="text-[10px]">{release.type}</Badge>
                        <Badge variant={statusColor(release.status)} className="text-[10px]">{release.status}</Badge>
                      </div>
                      <div className="mt-2.5 flex items-center justify-between text-[11px] text-[var(--muted-foreground)]">
                        <span className="flex items-center gap-1">
                          <Music className="h-3 w-3" /> {release.tracks} tracks
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" /> {release.releaseDate}
                        </span>
                      </div>
                      {release.streams !== '-' && (
                        <p className="mt-2 text-[13px] font-medium">{release.streams} streams</p>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
              {filtered.length === 0 && (
                <div className="flex flex-col items-center justify-center py-12 text-[var(--muted-foreground)]">
                  <Disc3 className="mb-2 h-6 w-6" strokeWidth={1.5} />
                  <p className="text-[13px]">No releases found</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
