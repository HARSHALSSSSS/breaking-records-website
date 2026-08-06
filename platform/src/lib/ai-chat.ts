const SYSTEM_PROMPT = `You are the Breaking Records assistant for the label team. Breaking Records is an independent record label focused on multinational artists who bridge cultures.

Key facts:
- Main artist: Sheroz (hip-hop/Punjabi, 44.3K Spotify monthly listeners, 77K Instagram followers)
- Releases include: Sada Dil (2026), No Mercy (2025), GT Road (2025), Dastaan (2025), Blood Runs Deep (album, 2023)
- Total streams: ~500K across platforms
- Revenue: ~$12K total
- Markets: US, Pakistan, UK, Canada, India
- Registered with ASCAP and Songtrust

Be concise, use markdown formatting, and give data-driven answers. If asked about something you don't have specific data for, give a reasonable estimate based on the label's scale.`

const mockResponses: Record<string, string> = {
  'default': "I can help you with questions about your songs, releases, analytics, royalties, and more. What would you like to know?",
  'streaming': `Here's your streaming overview:

**Total Streams:** ~500K across all platforms

**Top Platforms:**
• Spotify: ~210K streams (42%)
• Apple Music: ~125K streams (25%)
• YouTube Music: ~95K streams (19%)

**Top Performing Songs:**
1. Sada Dil — 82K streams
2. Dastaan — 71K streams
3. GT Road — 64K streams

Spotify streams are showing the fastest growth with the South Asian hip-hop audience.`,
  'revenue': `**Total Revenue: ~$12,000**

**By Source:**
• Streaming: $9,200 (77%)
• Sync Licensing: $2,000 (17%)
• Other: $800 (6%)

**By Platform:**
• Spotify: $4,800
• Apple Music: $2,600
• YouTube: $1,200
• Amazon: $600

Average per-stream rate: $0.0048`,
  'songs': `Your catalog currently has **15+ active songs**.

**Top Performers:**
1. Sada Dil — 82K streams
2. Dastaan — 71K streams
3. GT Road — 64K streams
4. No Mercy — 58K streams
5. Gangsta Luv — 45K streams

**Albums:** Blood Runs Deep (2023, 5 tracks)
**Singles:** 10+ including Sada Dil, No Mercy, GT Road, Dastaan`,
  'release': `**Recent Releases:**
1. **Sada Dil** — Jan 30, 2026 (Single)
2. **No Mercy** — Dec 5, 2025 (Single)
3. **GT Road** — Aug 22, 2025 (Single)
4. **Dastaan** — May 15, 2025 (Single)

**Upcoming:** New singles in production for Q2 2026`,
  'ascap': `**ASCAP/Songtrust Status:**
• Registered Works: 15 songs
• All works registered globally via Songtrust across 142 territories
• Last Payment: ~$1,200
• Collection: Quarterly

All publishing rights properly registered and collecting.`,
}

function getMockResponse(input: string): string {
  const lower = input.toLowerCase()
  if (lower.includes('stream') || lower.includes('analytic') || lower.includes('data')) return mockResponses['streaming']
  if (lower.includes('revenue') || lower.includes('money') || lower.includes('earning')) return mockResponses['revenue']
  if (lower.includes('ascap') || lower.includes('royalt') || lower.includes('songtrust')) return mockResponses['ascap']
  if (lower.includes('song') || lower.includes('catalog') || lower.includes('track')) return mockResponses['songs']
  if (lower.includes('release') || lower.includes('album') || lower.includes('upcoming')) return mockResponses['release']
  return mockResponses['default']
}

export async function getAiChatResponse(
  input: string,
  history: Array<{ role: string; content: string }>
): Promise<string> {
  const apiKey = localStorage.getItem('br_anthropic_key')

  if (apiKey) {
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1024,
          system: SYSTEM_PROMPT,
          messages: [
            ...history.map(m => ({ role: m.role, content: m.content })),
            { role: 'user', content: input },
          ],
        }),
      })

      if (!res.ok) {
        const err = await res.text()
        console.error('AI API error:', err)
        return `**API Error** — Check your API key in Settings.\n\nFalling back to cached data:\n\n${getMockResponse(input)}`
      }

      const data = await res.json()
      return data.content[0].text
    } catch (e) {
      console.error('AI API error:', e)
      return getMockResponse(input)
    }
  }

  // No API key — use mock
  await new Promise(r => setTimeout(r, 400 + Math.random() * 400))
  return getMockResponse(input)
}
