import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  FolderOpen, FileText, FileAudio, FileImage, FileSpreadsheet,
  Search, Upload, Download, MoreHorizontal, ChevronRight,
  Folder, ArrowLeft, Grid3X3, List,
} from 'lucide-react'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'

interface DriveItem {
  id: string; name: string; type: 'folder' | 'audio' | 'document' | 'image' | 'spreadsheet'
  size?: string; modified: string; shared: boolean; path: string[]
}

const driveItems: DriveItem[] = [
  { id: '1', name: 'Masters', type: 'folder', modified: 'Mar 12, 2026', shared: true, path: [] },
  { id: '2', name: 'Contracts', type: 'folder', modified: 'Mar 10, 2026', shared: false, path: [] },
  { id: '3', name: 'Artwork', type: 'folder', modified: 'Mar 8, 2026', shared: true, path: [] },
  { id: '4', name: 'Marketing Assets', type: 'folder', modified: 'Mar 5, 2026', shared: true, path: [] },
  { id: '5', name: 'Financial Reports', type: 'folder', modified: 'Feb 28, 2026', shared: false, path: [] },
  { id: '6', name: 'Midnight Algorithm - Final Master.wav', type: 'audio', size: '48.2 MB', modified: 'Mar 11, 2026', shared: true, path: ['Masters'] },
  { id: '7', name: 'Digital Dreams - Master.wav', type: 'audio', size: '52.1 MB', modified: 'Mar 7, 2026', shared: true, path: ['Masters'] },
  { id: '8', name: 'Neural Beats - Recording Agreement.pdf', type: 'document', size: '2.4 MB', modified: 'Mar 10, 2026', shared: false, path: ['Contracts'] },
  { id: '9', name: 'SynthWave AI - Distribution Deal.pdf', type: 'document', size: '1.8 MB', modified: 'Mar 6, 2026', shared: false, path: ['Contracts'] },
  { id: '10', name: 'Epoch - Album Cover.png', type: 'image', size: '8.5 MB', modified: 'Mar 8, 2026', shared: true, path: ['Artwork'] },
  { id: '11', name: 'Diffusion - Single Art.png', type: 'image', size: '4.2 MB', modified: 'Mar 7, 2026', shared: true, path: ['Artwork'] },
  { id: '12', name: 'Q1 2026 Revenue Report.xlsx', type: 'spreadsheet', size: '340 KB', modified: 'Feb 28, 2026', shared: false, path: ['Financial Reports'] },
  { id: '13', name: 'Royalty Statement - Feb 2026.xlsx', type: 'spreadsheet', size: '128 KB', modified: 'Feb 28, 2026', shared: false, path: ['Financial Reports'] },
  { id: '14', name: 'Press Kit.pdf', type: 'document', size: '12.4 MB', modified: 'Mar 1, 2026', shared: true, path: ['Marketing Assets'] },
  { id: '15', name: 'Social Media Calendar.xlsx', type: 'spreadsheet', size: '56 KB', modified: 'Mar 5, 2026', shared: true, path: ['Marketing Assets'] },
]

const fileIcons: Record<string, typeof FileText> = { folder: Folder, audio: FileAudio, document: FileText, image: FileImage, spreadsheet: FileSpreadsheet }

export default function Drive() {
  const [search, setSearch] = useState('')
  const [currentPath, setCurrentPath] = useState<string[]>([])
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list')

  const currentItems = driveItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase())
    if (currentPath.length === 0) return matchesSearch && item.path.length === 0
    return matchesSearch && JSON.stringify(item.path) === JSON.stringify(currentPath)
  })

  const Icon = (type: string) => fileIcons[type] || FileText

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Drive</h1>
          <p className="text-[13px] text-[var(--muted-foreground)]">Label files and documents</p>
        </div>
        <Button size="sm" className="gap-2 text-xs">
          <Upload className="h-3.5 w-3.5" /> Upload
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              {currentPath.length > 0 && (
                <Button variant="ghost" size="icon" onClick={() => setCurrentPath(p => p.slice(0, -1))} className="h-7 w-7">
                  <ArrowLeft className="h-3.5 w-3.5" />
                </Button>
              )}
              <div>
                <CardTitle className="text-[13px] font-semibold flex items-center gap-1">
                  <span>My Drive</span>
                  {currentPath.map((p, i) => (
                    <span key={i} className="flex items-center gap-1">
                      <ChevronRight className="h-3.5 w-3.5 text-[var(--muted-foreground)]" />
                      <span>{p}</span>
                    </span>
                  ))}
                </CardTitle>
                <CardDescription className="text-xs">{currentItems.length} items</CardDescription>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--muted-foreground)]" />
                <Input placeholder="Search files..." className="pl-9 w-56 h-8 text-xs" value={search} onChange={e => setSearch(e.target.value)} />
              </div>
              <div className="flex rounded-xl border border-[var(--border)] overflow-hidden">
                <Button variant={viewMode === 'list' ? 'secondary' : 'ghost'} size="icon" className="h-7 w-7 rounded-none" onClick={() => setViewMode('list')}>
                  <List className="h-3.5 w-3.5" />
                </Button>
                <Button variant={viewMode === 'grid' ? 'secondary' : 'ghost'} size="icon" className="h-7 w-7 rounded-none" onClick={() => setViewMode('grid')}>
                  <Grid3X3 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {viewMode === 'list' ? (
            <table className="w-full">
              <thead>
                <tr className="border-b border-[var(--border)] text-left text-[11px] font-medium uppercase tracking-wider text-[var(--muted-foreground)]">
                  <th className="pb-3 pr-4">Name</th>
                  <th className="pb-3 pr-4">Size</th>
                  <th className="pb-3 pr-4">Modified</th>
                  <th className="pb-3 pr-4">Shared</th>
                  <th className="pb-3"></th>
                </tr>
              </thead>
              <tbody>
                {currentItems.map(item => {
                  const FileIcon = Icon(item.type)
                  return (
                    <tr
                      key={item.id}
                      className={cn('border-b border-[var(--border)] last:border-0 transition-colors', item.type === 'folder' ? 'cursor-pointer hover:bg-black/[0.03]' : 'hover:bg-black/[0.02]')}
                      onClick={() => item.type === 'folder' && setCurrentPath([...currentPath, item.name])}
                    >
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--muted)]">
                            <FileIcon className="h-4 w-4 text-[var(--muted-foreground)]" strokeWidth={1.5} />
                          </div>
                          <span className="text-[13px] font-medium">{item.name}</span>
                        </div>
                      </td>
                      <td className="py-3 pr-4 text-[12px] text-[var(--muted-foreground)]">{item.size || '-'}</td>
                      <td className="py-3 pr-4 text-[12px] text-[var(--muted-foreground)]">{item.modified}</td>
                      <td className="py-3 pr-4">{item.shared && <Badge variant="outline" className="text-[10px]">Shared</Badge>}</td>
                      <td className="py-3">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-6 w-6" onClick={e => e.stopPropagation()}>
                              <MoreHorizontal className="h-3.5 w-3.5" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem><Download className="h-3.5 w-3.5" /> Download</DropdownMenuItem>
                            <DropdownMenuItem><FolderOpen className="h-3.5 w-3.5" /> Open</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {currentItems.map(item => {
                const FileIcon = Icon(item.type)
                return (
                  <div
                    key={item.id}
                    className={cn('flex flex-col items-center gap-2 rounded-xl border border-[var(--border)] bg-white/50 p-4 transition-all hover:shadow-sm', item.type === 'folder' ? 'cursor-pointer hover:bg-black/[0.03]' : 'hover:bg-black/[0.02]')}
                    onClick={() => item.type === 'folder' && setCurrentPath([...currentPath, item.name])}
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--muted)]">
                      <FileIcon className="h-5 w-5 text-[var(--muted-foreground)]" strokeWidth={1.5} />
                    </div>
                    <p className="text-center text-[11px] font-medium line-clamp-2">{item.name}</p>
                    <p className="text-[10px] text-[var(--muted-foreground)]">{item.modified}</p>
                  </div>
                )
              })}
            </div>
          )}
          {currentItems.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12 text-[var(--muted-foreground)]">
              <FolderOpen className="mb-2 h-6 w-6" strokeWidth={1.5} />
              <p className="text-[13px]">No files found</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
