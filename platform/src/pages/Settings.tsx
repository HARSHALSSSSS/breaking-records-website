import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { useAuth } from '@/context/AuthContext'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { User, Bell, Shield, Link, CheckCircle, AlertCircle, Key } from 'lucide-react'
import { useState } from 'react'

const integrations = [
  { name: 'Spotify for Artists', connected: true },
  { name: 'Apple Music', connected: true },
  { name: 'ASCAP', connected: true },
  { name: 'Songtrust', connected: true },
  { name: 'Google Drive', connected: true },
  { name: 'DistroKid', connected: false },
  { name: 'YouTube Music', connected: true },
  { name: 'SoundCloud', connected: false },
]

export default function Settings() {
  const { user } = useAuth()
  const [anthropicKey, setAnthropicKey] = useState(() => localStorage.getItem('br_anthropic_key') || '')
  const [keySaved, setKeySaved] = useState(false)

  const saveApiKey = () => {
    if (anthropicKey.trim()) {
      localStorage.setItem('br_anthropic_key', anthropicKey.trim())
    } else {
      localStorage.removeItem('br_anthropic_key')
    }
    setKeySaved(true)
    setTimeout(() => setKeySaved(false), 2000)
  }

  return (
    <div className="mx-auto max-w-3xl flex flex-col gap-5">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">Settings</h1>
        <p className="text-[13px] text-[var(--muted-foreground)]">Account and preferences</p>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-[13px] font-semibold flex items-center gap-2">
            <Key className="h-4 w-4" strokeWidth={1.8} /> API Keys
          </CardTitle>
          <CardDescription className="text-xs">Connect AI services to power the assistant</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-[13px] font-medium">Anthropic API Key</label>
            <div className="flex gap-2">
              <Input
                type="password"
                placeholder="sk-ant-api03-..."
                value={anthropicKey}
                onChange={e => setAnthropicKey(e.target.value)}
              />
              <Button size="sm" onClick={saveApiKey}>
                {keySaved ? 'Saved!' : 'Save'}
              </Button>
            </div>
            <p className="text-[11px] text-[var(--muted-foreground)]">
              Powers the AI assistant with live Claude responses. Without a key, the assistant uses cached sample data.
              Get a key at <a href="https://console.anthropic.com" target="_blank" className="underline">console.anthropic.com</a>
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-[13px] font-semibold flex items-center gap-2">
            <User className="h-4 w-4" strokeWidth={1.8} /> Profile
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-5">
          <div className="flex items-center gap-4">
            <Avatar className="h-14 w-14">
              <AvatarFallback className="text-base bg-[var(--foreground)] text-white">
                {user?.name?.split(' ').map(n => n[0]).join('') || 'BR'}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold">{user?.name}</p>
              <p className="text-[13px] text-[var(--muted-foreground)]">{user?.role}</p>
            </div>
          </div>
          <Separator />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label className="text-[13px] font-medium">Full Name</label>
              <Input defaultValue={user?.name || ''} />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[13px] font-medium">Email</label>
              <Input defaultValue={user?.email || ''} />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[13px] font-medium">Role</label>
              <Input defaultValue={user?.role || ''} disabled />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[13px] font-medium">Company</label>
              <Input defaultValue="Breaking Records" disabled />
            </div>
          </div>
          <Button className="self-end" size="sm">Save Changes</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-[13px] font-semibold flex items-center gap-2">
            <Bell className="h-4 w-4" strokeWidth={1.8} /> Notifications
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          {[
            { label: 'New release alerts', desc: 'Notified when a release goes live' },
            { label: 'Royalty payments', desc: 'Incoming royalty notifications' },
            { label: 'Stream milestones', desc: 'When songs hit stream milestones' },
            { label: 'Weekly reports', desc: 'Weekly analytics summaries' },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between">
              <div>
                <p className="text-[13px] font-medium">{item.label}</p>
                <p className="text-[11px] text-[var(--muted-foreground)]">{item.desc}</p>
              </div>
              <label className="relative inline-flex cursor-pointer items-center">
                <input type="checkbox" defaultChecked className="peer sr-only" />
                <div className="h-5 w-9 rounded-full bg-[var(--muted)] after:absolute after:left-[2px] after:top-[2px] after:h-4 after:w-4 after:rounded-full after:bg-white after:transition-all peer-checked:bg-[var(--foreground)] peer-checked:after:translate-x-full" />
              </label>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-[13px] font-semibold flex items-center gap-2">
            <Link className="h-4 w-4" strokeWidth={1.8} /> Integrations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {integrations.map((int, i) => (
              <div key={i} className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-white/50 p-3">
                <span className="text-[13px] font-medium">{int.name}</span>
                {int.connected ? (
                  <Badge variant="success" className="gap-1 text-[10px]"><CheckCircle className="h-3 w-3" /> Connected</Badge>
                ) : (
                  <Button variant="outline" size="sm" className="gap-1 text-xs h-7"><AlertCircle className="h-3 w-3" /> Connect</Button>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-[13px] font-semibold flex items-center gap-2">
            <Shield className="h-4 w-4" strokeWidth={1.8} /> Security
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[13px] font-medium">Two-Factor Authentication</p>
              <p className="text-[11px] text-[var(--muted-foreground)]">Extra layer of security</p>
            </div>
            <Button variant="outline" size="sm" className="text-xs h-7">Enable</Button>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[13px] font-medium">Change Password</p>
              <p className="text-[11px] text-[var(--muted-foreground)]">Update your password</p>
            </div>
            <Button variant="outline" size="sm" className="text-xs h-7">Update</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
