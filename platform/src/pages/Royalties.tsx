import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  FileText, DollarSign, Search, ExternalLink, CheckCircle,
  Clock, AlertCircle, Globe, TrendingUp,
} from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useState } from 'react'

const ascapWorks = [
  { title: 'Midnight Algorithm', iswc: 'T-123456789-0', writers: 'Neural Beats', publisher: 'Breaking Records Publishing', status: 'registered', territories: 142, lastPayment: '$2,340' },
  { title: 'Digital Dreams', iswc: 'T-123456789-1', writers: 'SynthWave AI', publisher: 'Breaking Records Publishing', status: 'registered', territories: 142, lastPayment: '$1,890' },
  { title: 'Binary Sunset', iswc: 'T-123456789-2', writers: 'Code & Keys', publisher: 'Breaking Records Publishing', status: 'registered', territories: 142, lastPayment: '$1,230' },
  { title: 'Token Flow', iswc: 'T-123456789-3', writers: 'The Transformers', publisher: 'Breaking Records Publishing', status: 'registered', territories: 142, lastPayment: '$980' },
  { title: 'Latent Space', iswc: 'T-123456789-4', writers: 'Deep House AI', publisher: 'Breaking Records Publishing', status: 'registered', territories: 142, lastPayment: '$870' },
  { title: 'Backpropagation', iswc: 'T-123456789-5', writers: 'Neural Beats', publisher: 'Breaking Records Publishing', status: 'registered', territories: 142, lastPayment: '$650' },
  { title: 'Loss Function', iswc: 'T-123456789-6', writers: 'Code & Keys', publisher: 'Breaking Records Publishing', status: 'pending', territories: 0, lastPayment: '-' },
  { title: 'Overfitting', iswc: 'T-123456789-7', writers: 'Deep House AI', publisher: 'Breaking Records Publishing', status: 'pending', territories: 0, lastPayment: '-' },
]

const royaltyHistory = [
  { quarter: 'Q2 2025', amount: 5210.75, status: 'paid' },
  { quarter: 'Q3 2025', amount: 6890.25, status: 'paid' },
  { quarter: 'Q4 2025', amount: 8420.50, status: 'paid' },
  { quarter: 'Q1 2026', amount: 9800, status: 'processing' },
]

const royaltyChart = [
  { month: 'Apr', amount: 1520 }, { month: 'May', amount: 1680 }, { month: 'Jun', amount: 2010 },
  { month: 'Jul', amount: 2150 }, { month: 'Aug', amount: 2340 }, { month: 'Sep', amount: 2400 },
  { month: 'Oct', amount: 2650 }, { month: 'Nov', amount: 2890 }, { month: 'Dec', amount: 2880 },
  { month: 'Jan', amount: 3100 }, { month: 'Feb', amount: 3250 }, { month: 'Mar', amount: 3450 },
]

const songtrustStatuses = [
  { territory: 'United States', pro: 'ASCAP', status: 'active', collections: '$4,230' },
  { territory: 'United Kingdom', pro: 'PRS', status: 'active', collections: '$1,890' },
  { territory: 'Germany', pro: 'GEMA', status: 'active', collections: '$1,120' },
  { territory: 'France', pro: 'SACEM', status: 'active', collections: '$780' },
  { territory: 'Japan', pro: 'JASRAC', status: 'active', collections: '$650' },
  { territory: 'Brazil', pro: 'ECAD', status: 'pending', collections: '-' },
  { territory: 'South Korea', pro: 'KOMCA', status: 'pending', collections: '-' },
]

const tooltipStyle = { backgroundColor: 'white', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '10px', fontSize: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }

export default function Royalties() {
  const [search, setSearch] = useState('')
  const filteredWorks = ascapWorks.filter(w => w.title.toLowerCase().includes(search.toLowerCase()) || w.writers.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">Royalties</h1>
        <p className="text-[13px] text-[var(--muted-foreground)]">ASCAP & Songtrust administration</p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
        {[
          { label: 'Total Royalties (TTM)', value: '$30,521', icon: DollarSign },
          { label: 'Registered Works', value: '8', icon: FileText },
          { label: 'Territories', value: '142', icon: Globe },
          { label: 'QoQ Growth', value: '+16.4%', icon: TrendingUp },
        ].map((s, i) => (
          <Card key={i}>
            <CardContent className="flex items-center gap-3 p-4">
              <s.icon className="h-4 w-4 text-[var(--muted-foreground)]" strokeWidth={1.8} />
              <div>
                <p className="text-lg font-semibold">{s.value}</p>
                <p className="text-[11px] text-[var(--muted-foreground)]">{s.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="works">
        <TabsList>
          <TabsTrigger value="works">ASCAP Works</TabsTrigger>
          <TabsTrigger value="payments">Payments</TabsTrigger>
          <TabsTrigger value="songtrust">Songtrust</TabsTrigger>
        </TabsList>

        <TabsContent value="works">
          <Card>
            <CardHeader>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <CardTitle className="text-[13px] font-semibold">Registered Works</CardTitle>
                  <CardDescription className="text-xs">Songs registered with ASCAP</CardDescription>
                </div>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--muted-foreground)]" />
                  <Input placeholder="Search works..." className="pl-9 w-56 h-8 text-xs" value={search} onChange={e => setSearch(e.target.value)} />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[var(--border)] text-left text-[11px] font-medium uppercase tracking-wider text-[var(--muted-foreground)]">
                      <th className="pb-3 pr-4">Title</th>
                      <th className="pb-3 pr-4">ISWC</th>
                      <th className="pb-3 pr-4">Writers</th>
                      <th className="pb-3 pr-4">Territories</th>
                      <th className="pb-3 pr-4">Last Payment</th>
                      <th className="pb-3 pr-4">Status</th>
                      <th className="pb-3"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredWorks.map((work, i) => (
                      <tr key={i} className="border-b border-[var(--border)] last:border-0 hover:bg-black/[0.02] transition-colors">
                        <td className="py-3 pr-4">
                          <p className="text-[13px] font-medium">{work.title}</p>
                          <p className="text-[11px] text-[var(--muted-foreground)]">{work.publisher}</p>
                        </td>
                        <td className="py-3 pr-4 text-[11px] font-mono text-[var(--muted-foreground)]">{work.iswc}</td>
                        <td className="py-3 pr-4 text-[13px]">{work.writers}</td>
                        <td className="py-3 pr-4 text-[13px]">{work.territories || '-'}</td>
                        <td className="py-3 pr-4 text-[13px] font-medium">{work.lastPayment}</td>
                        <td className="py-3 pr-4">
                          <Badge variant={work.status === 'registered' ? 'success' : 'warning'} className="gap-1 text-[10px]">
                            {work.status === 'registered' ? <CheckCircle className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                            {work.status}
                          </Badge>
                        </td>
                        <td className="py-3">
                          <Button variant="ghost" size="icon" className="h-6 w-6">
                            <ExternalLink className="h-3 w-3" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payments">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-[13px] font-semibold">Payment History</CardTitle>
                <CardDescription className="text-xs">Quarterly royalty payments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-3">
                  {royaltyHistory.map((p, i) => (
                    <div key={i} className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-white/50 p-4">
                      <div>
                        <p className="text-[13px] font-medium">{p.quarter}</p>
                        <p className="text-lg font-semibold">${p.amount.toLocaleString()}</p>
                      </div>
                      <Badge variant={p.status === 'paid' ? 'success' : 'warning'} className="gap-1 text-[10px]">
                        {p.status === 'paid' ? <CheckCircle className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                        {p.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-[13px] font-semibold">Royalty Trend</CardTitle>
                <CardDescription className="text-xs">Monthly collections</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[340px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={royaltyChart}>
                      <defs>
                        <linearGradient id="royaltyGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#1a1a1a" stopOpacity={0.08} />
                          <stop offset="95%" stopColor="#1a1a1a" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" />
                      <XAxis dataKey="month" stroke="#adb5bd" fontSize={11} tickLine={false} axisLine={false} />
                      <YAxis stroke="#adb5bd" fontSize={11} tickLine={false} axisLine={false} tickFormatter={v => `$${v / 1000}K`} />
                      <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => [`$${v.toLocaleString()}`, 'Royalties']} />
                      <Area type="monotone" dataKey="amount" stroke="#1a1a1a" fill="url(#royaltyGrad)" strokeWidth={1.5} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="songtrust">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-[13px] font-semibold">Songtrust Global Registration</CardTitle>
              <CardDescription className="text-xs">Publishing across territories</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[var(--border)] text-left text-[11px] font-medium uppercase tracking-wider text-[var(--muted-foreground)]">
                      <th className="pb-3 pr-4">Territory</th>
                      <th className="pb-3 pr-4">PRO</th>
                      <th className="pb-3 pr-4">Collections</th>
                      <th className="pb-3 pr-4">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {songtrustStatuses.map((s, i) => (
                      <tr key={i} className="border-b border-[var(--border)] last:border-0 hover:bg-black/[0.02] transition-colors">
                        <td className="py-3 pr-4 text-[13px] font-medium">{s.territory}</td>
                        <td className="py-3 pr-4 text-[13px] text-[var(--muted-foreground)]">{s.pro}</td>
                        <td className="py-3 pr-4 text-[13px] font-medium">{s.collections}</td>
                        <td className="py-3 pr-4">
                          <Badge variant={s.status === 'active' ? 'success' : 'warning'} className="gap-1 text-[10px]">
                            {s.status === 'active' ? <CheckCircle className="h-3 w-3" /> : <AlertCircle className="h-3 w-3" />}
                            {s.status}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
