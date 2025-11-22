'use client'
import { useEffect, useState } from 'react'
import { loadPrefs } from '@/lib/store'

type Message = { role: 'user' | 'assistant'; content: string }

export default function AiAssistant() {
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content:
        '??????! ??? ?????? ????? ????? ??????. ?????? ?? ????? ?? ???? ???? ?? ????? ????.',
    },
  ])
  const [loading, setLoading] = useState(false)
  const [locale, setLocale] = useState(loadPrefs())
  useEffect(() => setLocale(loadPrefs()), [])

  async function send() {
    if (!input.trim()) return
    const content = input.trim()
    setMessages((m) => [...m, { role: 'user', content }])
    setInput('')
    setLoading(true)
    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: content, native: locale.native, target: locale.target }),
      })
      const data = await res.json()
      setMessages((m) => [...m, { role: 'assistant', content: data.reply }])
    } catch {
      setMessages((m) => [
        ...m,
        { role: 'assistant', content: '?????? ??? ???. ???? ??????.' },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card p-4">
      <h3 className="font-semibold mb-2">????? ?????? ?????????</h3>
      <div className="grid gap-2 max-h-64 overflow-auto pr-2">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`p-2 rounded ${m.role === 'user' ? 'bg-indigo-50 dark:bg-indigo-900/40' : 'bg-gray-50 dark:bg-gray-800'}`}
          >
            {m.content}
          </div>
        ))}
      </div>
      <div className="mt-3 flex gap-2">
        <input
          className="flex-1 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 p-2"
          placeholder="???? ????? ???..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && send()}
        />
        <button className="btn btn-primary" onClick={send} disabled={loading}>
          {loading ? '...????' : '?????'}
        </button>
      </div>
    </div>
  )
}

