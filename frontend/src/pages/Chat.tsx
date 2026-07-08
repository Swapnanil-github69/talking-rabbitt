import { useState } from 'react'

const initialMessages = [
  { role: 'assistant', text: 'Ask me anything about your data.' },
]

export default function Chat() {
  const [messages, setMessages] = useState(initialMessages)
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!input.trim()) return
    const userMessage = { role: 'user', text: input.trim() }
    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setIsTyping(true)
    setTimeout(() => {
      setMessages((prev) => [...prev, { role: 'assistant', text: 'This is a placeholder response. Gemini integration will come later.' }])
      setIsTyping(false)
    }, 800)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8 xl:grid-cols-[0.75fr_0.45fr]">
        <div className="rounded-[32px] border border-white/10 bg-[#0D121F] p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-[#00C48C]">AI Chat</p>
              <h1 className="mt-2 text-3xl font-semibold text-white">Converse with your BI assistant</h1>
            </div>
            <div className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300">Placeholder only</div>
          </div>
          <div className="max-h-[60vh] space-y-4 overflow-y-auto rounded-[28px] border border-white/10 bg-[#05070B] p-5">
            {messages.map((message, index) => (
              <div key={index} className={`rounded-3xl p-4 ${message.role === 'user' ? 'bg-[#00C48C]/10 text-white self-end' : 'bg-[#0D121F] text-slate-300'}`}>
                <div className="text-sm font-semibold text-white">{message.role === 'user' ? 'You' : 'Rabbit'}</div>
                <p className="mt-2 text-sm leading-7">{message.text}</p>
              </div>
            ))}
            {isTyping && <div className="text-sm text-slate-400">Rabbit is typing...</div>}
          </div>
          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 rounded-[24px] border border-white/10 bg-[#05070B] p-4 sm:flex-row">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="min-h-[100px] flex-1 rounded-2xl border border-white/10 bg-[#0E131F] p-4 text-sm text-white outline-none"
              placeholder="Ask a question about your dataset..."
            />
            <button type="submit" className="rounded-full bg-[#00C48C] px-6 py-4 text-sm font-semibold text-[#03110c] transition hover:bg-[#00A877]">Send</button>
          </form>
        </div>
        <aside className="rounded-[32px] border border-white/10 bg-[#0D121F] p-6">
          <h2 className="text-xl font-semibold text-white">Recent chats</h2>
          <div className="mt-5 space-y-3">
            {['Sales drop', 'Best category', 'ROI by campaign'].map((item) => (
              <button key={item} className="w-full rounded-2xl border border-white/10 bg-[#05070B] px-4 py-3 text-left text-sm text-slate-300 transition hover:bg-white/5">{item}</button>
            ))}
          </div>
        </aside>
      </div>
    </div>
  )
}
