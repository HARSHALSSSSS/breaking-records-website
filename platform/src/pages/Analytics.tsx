import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Globe, DollarSign, Users, Play } from 'lucide-react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell,
  LineChart, Line, Legend,
} from 'recharts'

const revenueData = [
  { month: 'Jul', streaming: 18200, sync: 4500, merch: 2100 },
  { month: 'Aug', streaming: 19800, sync: 3200, merch: 2400 },
  { month: 'Sep', streaming: 22100, sync: 6800, merch: 1900 },
  { month: 'Oct', streaming: 24500, sync: 5100, merch: 2800 },
  { month: 'Nov', streaming: 26300, sync: 4200, merch: 3100 },
  { month: 'Dec', streaming: 29800, sync: 7500, merch: 4200 },
  { month: 'Jan', streaming: 27100, sync: 3800, merch: 3600 },
  { month: 'Feb', streaming: 31200, sync: 5600, merch: 2900 },
  { month: 'Mar', streaming: 33400, sync: 6100, merch: 3200 },
]

const geoData = [
  { country: 'United States', listeners: 345000, pct: 38.7 },
  { country: 'United Kingdom', listeners: 123000, pct: 13.8 },
  { country: 'Germany', listeners: 89000, pct: 10.0 },
  { country: 'Brazil', listeners: 78000, pct: 8.8 },
  { country: 'Japan', listeners: 65000, pct: 7.3 },
  { country: 'Canada', listeners: 54000, pct: 6.1 },
  { country: 'France', listeners: 48000, pct: 5.4 },
  { country: 'Australia', listeners: 42000, pct: 4.7 },
  { country: 'Other', listeners: 46000, pct: 5.2 },
]

const platformPie = [
  { name: 'Spotify', value: 42 },
  { name: 'Apple Music', value: 25 },
  { name: 'YouTube', value: 19 },
  { name: 'Amazon', value: 8 },
  { name: 'Tidal', value: 3 },
  { name: 'Other', value: 3 },
]

const COLORS = ['#1a1a1a', '#6b7280', '#9ca3af', '#d1d5db', '#e5e7eb', '#f3f4f6']

const demographicData = [
  { age: '13-17', male: 8, female: 12, other: 3 },
  { age: '18-24', male: 22, female: 28, other: 5 },
  { age: '25-34', male: 18, female: 15, other: 4 },
  { age: '35-44', male: 10, female: 8, other: 2 },
  { age: '45-54', male: 5, female: 4, other: 1 },
  { age: '55+', male: 3, female: 2, other: 1 },
]

const stats = [
  { label: 'Total Revenue', value: '$284,320', change: '+12.5%', icon: DollarSign },
  { label: 'Total Streams', value: '12.4M', change: '+18.2%', icon: Play },
  { label: 'Monthly Listeners', value: '890K', change: '+24.1%', icon: Users },
  { label: 'Markets Reached', value: '84', change: '+6', icon: Globe },
]

const tooltipStyle = { backgroundColor: 'white', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '10px', fontSize: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }

export default function Analytics() {
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">Analytics</h1>
        <p className="text-[13px] text-[var(--muted-foreground)]">Performance overview</p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(s => (
          <Card key={s.label}>
            <CardContent className="flex items-center gap-3 p-4">
              <s.icon className="h-4 w-4 text-[var(--muted-foreground)]" strokeWidth={1.8} />
              <div>
                <p className="text-lg font-semibold">{s.value}</p>
                <div className="flex items-center gap-2">
                  <p className="text-[11px] text-[var(--muted-foreground)]">{s.label}</p>
                  <Badge variant="success" className="text-[9px] px-1.5">{s.change}</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="revenue">
        <TabsList>
          <TabsTrigger value="revenue">Revenue</TabsTrigger>
          <TabsTrigger value="audience">Audience</TabsTrigger>
          <TabsTrigger value="geography">Geography</TabsTrigger>
          <TabsTrigger value="platforms">Platforms</TabsTrigger>
        </TabsList>

        <TabsContent value="revenue">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-[13px] font-semibold">Revenue Breakdown</CardTitle>
              <CardDescription className="text-xs">Monthly revenue by source</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[380px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" />
                    <XAxis dataKey="month" stroke="#adb5bd" fontSize={11} tickLine={false} axisLine={false} />
                    <YAxis stroke="#adb5bd" fontSize={11} tickLine={false} axisLine={false} tickFormatter={v => `$${v / 1000}K`} />
                    <Tooltip contentStyle={tooltipStyle} formatter={(value, name) => [`$${Number(value).toLocaleString()}`, String(name).charAt(0).toUpperCase() + String(name).slice(1)]} />
                    <Legend wrapperStyle={{ fontSize: '11px' }} />
                    <Bar dataKey="streaming" fill="#1a1a1a" radius={[3, 3, 0, 0]} />
                    <Bar dataKey="sync" fill="#9ca3af" radius={[3, 3, 0, 0]} />
                    <Bar dataKey="merch" fill="#d1d5db" radius={[3, 3, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="audience">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-[13px] font-semibold">Audience Demographics</CardTitle>
              <CardDescription className="text-xs">Listener breakdown by age and gender</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[380px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={demographicData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" />
                    <XAxis dataKey="age" stroke="#adb5bd" fontSize={11} tickLine={false} axisLine={false} />
                    <YAxis stroke="#adb5bd" fontSize={11} tickLine={false} axisLine={false} tickFormatter={v => `${v}%`} />
                    <Tooltip contentStyle={tooltipStyle} />
                    <Legend wrapperStyle={{ fontSize: '11px' }} />
                    <Bar dataKey="male" fill="#1a1a1a" radius={[3, 3, 0, 0]} />
                    <Bar dataKey="female" fill="#9ca3af" radius={[3, 3, 0, 0]} />
                    <Bar dataKey="other" fill="#d1d5db" radius={[3, 3, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="geography">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-[13px] font-semibold">Geographic Distribution</CardTitle>
              <CardDescription className="text-xs">Where your listeners are</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="flex flex-col gap-2.5">
                  {geoData.map((g, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <span className="w-4 text-right text-[11px] text-[var(--muted-foreground)]">{i + 1}</span>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[13px] font-medium">{g.country}</span>
                          <span className="text-[11px] text-[var(--muted-foreground)]">{g.listeners.toLocaleString()}</span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-[var(--muted)]">
                          <div className="h-1.5 rounded-full bg-[var(--foreground)]" style={{ width: `${g.pct}%` }} />
                        </div>
                      </div>
                      <span className="w-10 text-right text-[11px] font-medium">{g.pct}%</span>
                    </div>
                  ))}
                </div>
                <div className="h-[340px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={geoData}>
                      <defs>
                        <linearGradient id="geoGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#1a1a1a" stopOpacity={0.08} />
                          <stop offset="95%" stopColor="#1a1a1a" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" />
                      <XAxis dataKey="country" stroke="#adb5bd" fontSize={9} angle={-45} textAnchor="end" height={80} tickLine={false} axisLine={false} />
                      <YAxis stroke="#adb5bd" fontSize={11} tickLine={false} axisLine={false} />
                      <Tooltip contentStyle={tooltipStyle} />
                      <Area type="monotone" dataKey="listeners" stroke="#1a1a1a" fill="url(#geoGrad)" strokeWidth={1.5} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="platforms">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-[13px] font-semibold">Platform Market Share</CardTitle>
                <CardDescription className="text-xs">Stream distribution</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[320px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={platformPie} cx="50%" cy="50%" innerRadius={70} outerRadius={120} paddingAngle={2} dataKey="value">
                        {platformPie.map((_, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${Number(v)}%`, 'Share']} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-2 flex flex-wrap gap-3 justify-center">
                  {platformPie.map((p, i) => (
                    <div key={i} className="flex items-center gap-1.5">
                      <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                      <span className="text-[11px]">{p.name} ({p.value}%)</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-[13px] font-semibold">Platform Growth</CardTitle>
                <CardDescription className="text-xs">Month-over-month trends</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[320px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={[
                      { month: 'Oct', spotify: 1800, apple: 1100, youtube: 850 },
                      { month: 'Nov', spotify: 2100, apple: 1200, youtube: 920 },
                      { month: 'Dec', spotify: 2400, apple: 1350, youtube: 1050 },
                      { month: 'Jan', spotify: 2200, apple: 1400, youtube: 980 },
                      { month: 'Feb', spotify: 2600, apple: 1500, youtube: 1100 },
                      { month: 'Mar', spotify: 2900, apple: 1650, youtube: 1250 },
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" />
                      <XAxis dataKey="month" stroke="#adb5bd" fontSize={11} tickLine={false} axisLine={false} />
                      <YAxis stroke="#adb5bd" fontSize={11} tickLine={false} axisLine={false} tickFormatter={v => `${v / 1000}K`} />
                      <Tooltip contentStyle={tooltipStyle} />
                      <Legend wrapperStyle={{ fontSize: '11px' }} />
                      <Line type="monotone" dataKey="spotify" stroke="#1a1a1a" strokeWidth={1.5} dot={false} />
                      <Line type="monotone" dataKey="apple" stroke="#9ca3af" strokeWidth={1.5} dot={false} />
                      <Line type="monotone" dataKey="youtube" stroke="#d1d5db" strokeWidth={1.5} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
