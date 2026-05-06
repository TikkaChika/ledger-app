import { useState, useRef, useEffect } from "react"

const GREEN = "#00e5a0"
const BG = "#141414"
const CARD = "#1c1c1c"

function HomeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5z" />
      <path d="M9 21V12h6v9" />
    </svg>
  )
}

function PulseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </svg>
  )
}

function LedgeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <line x1="8" y1="9" x2="16" y2="9" />
      <line x1="8" y1="13" x2="16" y2="13" />
      <line x1="8" y1="17" x2="12" y2="17" />
    </svg>
  )
}

function ProfileIcon({ active }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke={active ? GREEN : "#555"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
    </svg>
  )
}

function SendIcon({ active }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke={active ? "#0a2e22" : "#555"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <line x1="12" y1="19" x2="12" y2="5" />
      <polyline points="5 12 12 5 19 12" />
    </svg>
  )
}

const SYSTEM_PROMPT =
  "You are Ledge, a brutally honest but warm financial coach for college students. You know the user's spending data: Food delivery $180 (53%), Subscriptions $90 (26%), Shopping $34 (10%), Other $36 (11%). Total this week: $340. Last week: $210. Ledger Score: 61/100. Gems: 270. Keep responses concise — 2-3 sentences max. Be direct, specific, and never preachy. You are not an AI assistant, you are Ledge."

const INITIAL_MESSAGE = {
  id: 0,
  role: "ledge",
  text: "Hey Samay 👋 I've looked at your spending this week. You're at $340 — your highest week this month. I'm here if you want to talk through it. What's on your mind?",
}

const CHIPS = ["Why did I overspend?", "What should I cut?", "How do I hit 70?"]

const FALLBACK_REPLIES = [
  "Your food delivery spend is the issue — $180 is 53% of your week. Cap it at $60 and you save $120 this month.",
  "Cut food delivery to twice a week and you'd have saved $120. That's the one lever that moves everything.",
  "To hit 70 on your Ledger Score, complete the weekly truth check each week and keep food delivery under $80.",
]
let fallbackIdx = 0

export default function LedgeChat({ onNavigate, gems = 270 }) {
  const [messages, setMessages] = useState([INITIAL_MESSAGE])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [history, setHistory] = useState([])
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, isTyping])

  async function sendMessage(text) {
    const trimmed = text.trim()
    if (!trimmed || isTyping) return

    const userMsg = { id: Date.now(), role: "user", text: trimmed }
    const newHistory = [...history, { role: "user", content: trimmed }]

    setMessages((prev) => [...prev, userMsg])
    setInput("")
    setHistory(newHistory)
    setIsTyping(true)

    const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY

    if (!apiKey) {
      setTimeout(() => {
        const reply = FALLBACK_REPLIES[fallbackIdx % FALLBACK_REPLIES.length]
        fallbackIdx++
        const ledgeMsg = { id: Date.now() + 1, role: "ledge", text: reply }
        setMessages((prev) => [...prev, ledgeMsg])
        setHistory((prev) => [...prev, { role: "assistant", content: reply }])
        setIsTyping(false)
      }, 1200)
      return
    }

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey,
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: newHistory,
        }),
      })
      const data = await res.json()
      const responseText = data?.content?.[0]?.text ?? "Something went wrong. Try again."
      const ledgeMsg = { id: Date.now() + 1, role: "ledge", text: responseText }
      setMessages((prev) => [...prev, ledgeMsg])
      setHistory((prev) => [...prev, { role: "assistant", content: responseText }])
    } catch {
      const errMsg = { id: Date.now() + 1, role: "ledge", text: "Having trouble connecting right now. Try again in a moment." }
      setMessages((prev) => [...prev, errMsg])
    } finally {
      setIsTyping(false)
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      sendMessage(input)
    }
  }

  const canSend = input.trim().length > 0 && !isTyping

  return (
    <div className="flex flex-col h-[844px]" style={{ backgroundColor: BG }}>
      <style>{`
        @keyframes typingDot {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.35; }
          30%            { transform: translateY(-5px); opacity: 1; }
        }
      `}</style>

      {/* Header */}
      <div className="flex flex-col items-center pt-14 pb-4 px-5 flex-shrink-0">
        <div className="flex items-center gap-2 mb-0.5">
          <h1 className="text-white text-lg font-bold">Ledge</h1>
          <span
            className="w-2 h-2 rounded-full flex-shrink-0"
            style={{ backgroundColor: GREEN, boxShadow: `0 0 6px ${GREEN}` }}
          />
        </div>
        <p className="text-white/40 text-xs">Your financial coach</p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 pb-2">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-end gap-2 mb-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
          >
            {msg.role === "ledge" && (
              <span className="text-xl leading-none flex-shrink-0 mb-0.5">💎</span>
            )}
            <div
              className="max-w-[75%] px-4 py-3 text-sm leading-relaxed"
              style={{
                backgroundColor: msg.role === "ledge" ? CARD : GREEN,
                color: msg.role === "ledge" ? "rgba(255,255,255,0.85)" : "#0a2e22",
                borderRadius: msg.role === "ledge" ? "18px 18px 18px 4px" : "18px 18px 4px 18px",
              }}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex items-end gap-2 mb-3">
            <span className="text-xl leading-none flex-shrink-0 mb-0.5">💎</span>
            <div
              className="px-4 py-3.5 flex gap-1.5 items-center"
              style={{ backgroundColor: CARD, borderRadius: "18px 18px 18px 4px" }}
            >
              {[0, 0.18, 0.36].map((delay, i) => (
                <span
                  key={i}
                  className="w-1.5 h-1.5 rounded-full block"
                  style={{
                    backgroundColor: "#666",
                    animation: `typingDot 0.9s ease-in-out ${delay}s infinite`,
                  }}
                />
              ))}
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested chips */}
      <div className="flex gap-2 px-4 pb-3 flex-shrink-0 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
        {CHIPS.map((chip) => (
          <button
            key={chip}
            onClick={() => sendMessage(chip)}
            disabled={isTyping}
            className="flex-shrink-0 text-xs font-semibold px-3 py-2 rounded-full border transition-opacity active:opacity-60"
            style={{
              borderColor: GREEN + "55",
              color: GREEN,
              backgroundColor: GREEN + "11",
              opacity: isTyping ? 0.4 : 1,
            }}
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Input bar */}
      <div
        className="flex items-center gap-3 mx-4 mb-3 px-4 py-3 rounded-2xl flex-shrink-0"
        style={{ backgroundColor: CARD }}
      >
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask Ledge anything..."
          className="flex-1 bg-transparent text-white text-sm outline-none placeholder:text-white/30"
        />
        <button
          onClick={() => sendMessage(input)}
          disabled={!canSend}
          className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors"
          style={{ backgroundColor: canSend ? GREEN : "#2a2a2a" }}
        >
          <SendIcon active={canSend} />
        </button>
      </div>

      {/* Bottom nav */}
      <div
        className="flex items-center justify-around px-2 py-3 border-t"
        style={{ backgroundColor: BG, borderColor: "#252525" }}
      >
        {[
          { label: "Home",    icon: <HomeIcon />,             screen: "dashboard" },
          { label: "Pulse",   icon: <PulseIcon />,            screen: "pulse" },
          { label: "Ledge",   icon: <LedgeIcon />,            screen: "ledger" },
          { label: "Profile", icon: <ProfileIcon active />,   screen: null },
        ].map(({ label, icon, screen }) => (
          <button
            key={label}
            onClick={() => screen && onNavigate(screen)}
            className="flex flex-col items-center gap-1 px-4 py-1"
          >
            {icon}
            <span
              className="text-[10px] font-medium"
              style={{ color: label === "Profile" ? GREEN : "#555" }}
            >
              {label}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
