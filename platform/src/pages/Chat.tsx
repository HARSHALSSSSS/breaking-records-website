import { useState, useRef, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Send, Copy, RotateCcw, Key } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { getAiChatResponse } from '@/lib/ai-chat'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
}

export default function Chat() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [messages, setMessages] = useState<Message[]>([
    { id: '0', role: 'assistant', content: "Hey — I'm your Breaking Records assistant. Ask me about streams, revenue, songs, releases, royalties, or anything else." },
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const initialQuerySent = useRef(false)
  const hasApiKey = !!localStorage.getItem('br_anthropic_key')

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isTyping])

  // Auto-send query from URL param
  useEffect(() => {
    const q = searchParams.get('q')
    if (q && !initialQuerySent.current) {
      initialQuerySent.current = true
      sendMessage(q)
    }
  }, [searchParams])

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
    'Top performing songs',
    'Catalog overview',
  ]

  return (
    <div className="flex flex-col gap-5 h-[calc(100vh-40px)]">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Assistant</h1>
          <p className="text-[13px] text-[var(--muted-foreground)]">AI-powered label intelligence</p>
        </div>
        {!hasApiKey && (
          <Button variant="outline" size="sm" className="gap-2 text-xs" onClick={() => navigate('/settings')}>
            <Key className="h-3.5 w-3.5" />
            Add API Key for live AI
          </Button>
        )}
      </div>

      <Card className="flex flex-col flex-1 overflow-hidden">
        <CardContent className="flex flex-1 flex-col overflow-hidden p-4">
          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto pr-2 mb-3">
            <div className="flex flex-col gap-4 max-w-3xl mx-auto">
              {messages.map(msg => (
                <div key={msg.id} className={cn('flex gap-3', msg.role === 'user' && 'flex-row-reverse')}>
                  <Avatar className="h-7 w-7 shrink-0 mt-0.5">
                    <AvatarFallback className={cn(
                      'text-[10px]',
                      msg.role === 'assistant' ? 'bg-[var(--foreground)] text-white' : 'bg-[var(--muted)]'
                    )}>
                      {msg.role === 'assistant' ? 'BR' : user?.name?.charAt(0) || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <div className={cn('max-w-[80%] flex flex-col gap-1', msg.role === 'user' && 'items-end')}>
                    <div className={cn(
                      'rounded-2xl px-4 py-2.5 text-[13px] leading-relaxed',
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
                <div className="flex gap-3">
                  <Avatar className="h-7 w-7 shrink-0 mt-0.5">
                    <AvatarFallback className="bg-[var(--foreground)] text-white text-[10px]">BR</AvatarFallback>
                  </Avatar>
                  <div className="rounded-2xl bg-[var(--muted)] px-4 py-3">
                    <div className="flex gap-1">
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--muted-foreground)]" style={{ animationDelay: '0ms' }} />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--muted-foreground)]" style={{ animationDelay: '150ms' }} />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--muted-foreground)]" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {messages.length <= 1 && (
              <div className="mt-6 flex flex-wrap gap-2 max-w-3xl mx-auto">
                {quickPrompts.map((q, i) => (
                  <button
                    key={i}
                    onClick={() => sendMessage(q)}
                    className="rounded-full border border-[var(--border)] bg-white/60 px-3.5 py-1.5 text-[12px] text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Input */}
          <div className="max-w-3xl mx-auto w-full">
            <div className="flex items-end gap-2 rounded-xl border border-[var(--border)] bg-white/60 backdrop-blur-sm p-2">
              <textarea
                ref={inputRef}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask anything about your label..."
                className="min-h-[36px] max-h-[120px] flex-1 resize-none bg-transparent px-2 py-1.5 text-[13px] outline-none placeholder:text-[var(--muted-foreground)]"
                rows={1}
              />
              <Button
                size="icon"
                className="h-8 w-8 shrink-0 rounded-lg"
                disabled={!input.trim() || isTyping}
                onClick={() => sendMessage(input)}
              >
                <Send className="h-3.5 w-3.5" />
              </Button>
            </div>
            {!hasApiKey && (
              <p className="text-center text-[11px] text-[var(--muted-foreground)] mt-2">
                Using cached responses — add your Anthropic API key in Settings for live AI
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
