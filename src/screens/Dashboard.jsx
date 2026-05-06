import { useState, useEffect } from "react"

const GREEN = "#00e5a0"
const BG = "#141414"
const CARD = "#1c1c1c"

function HomeIcon({ active }) {
  return (
    <svg viewBox="0 0 24 24" fill={active ? GREEN : "none"} stroke={active ? GREEN : "#555"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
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

function ProfileIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
    </svg>
  )
}

function UberEatsIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  )
}

function MusicIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M9 18V5l12-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="16" r="3" />
    </svg>
  )
}

function BoxIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M21 16V8a2 2 0 0 0-1-1.73L13 2.27a2 2 0 0 0-2 0L4 6.27A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
    </svg>
  )
}

function ForkIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
      <path d="M7 2v20" />
      <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
    </svg>
  )
}

const transactions = [
  { name: "Uber Eats", category: "Food delivery", amount: 24.0, icon: <UberEatsIcon />, color: "#2a1a0e", tint: "#f97316" },
  { name: "Spotify", category: "Subscription", amount: 9.99, icon: <MusicIcon />, color: "#0e1f2a", tint: "#1db954" },
  { name: "Amazon", category: "Shopping", amount: 34.0, icon: <BoxIcon />, color: "#1a1a0e", tint: "#f59e0b" },
  { name: "Chipotle", category: "Food", amount: 13.0, icon: <ForkIcon />, color: "#1f0e0e", tint: "#ef4444" },
]

const accounts = [
  { name: "Chase", label: "Checking", amount: 1200 },
  { name: "Venmo", label: "", amount: 340 },
  { name: "Cash App", label: "", amount: 300 },
]

const navItems = [
  { label: "Home", icon: (active) => <HomeIcon active={active} />, active: true, screen: null },
  { label: "Pulse", icon: () => <PulseIcon />, active: false, screen: "pulse" },
  { label: "Ledge", icon: () => <LedgeIcon />, active: false, screen: "ledger" },
  { label: "Profile", icon: () => <ProfileIcon />, active: false, screen: "ledgeChat" },
]

function ChevronIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <path d="M9 18l6-6-6-6" />
    </svg>
  )
}

function RepeatIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <polyline points="17 1 21 5 17 9" />
      <path d="M3 11V9a4 4 0 0 1 4-4h14" />
      <polyline points="7 23 3 19 7 15" />
      <path d="M21 13v2a4 4 0 0 1-4 4H3" />
    </svg>
  )
}

const FALLBACK = "You've spent $180 on food delivery this month. Cook 3× this week and save $60."

export default function Dashboard({ onNavigate, gems = 240 }) {
  const [dismissed, setDismissed] = useState(false)
  const [nudge, setNudge] = useState(null)
  const [nudgeLoading, setNudgeLoading] = useState(true)

  useEffect(() => {
    const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY
    console.log("[OneChange] API key present:", !!apiKey)
    if (!apiKey) {
      console.warn("[OneChange] No VITE_ANTHROPIC_API_KEY found — using fallback")
      setNudge(FALLBACK)
      setNudgeLoading(false)
      return
    }
    fetch("https://api.anthropic.com/v1/messages", {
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
        system: "You are Ledge, a brutally honest but supportive financial coach for college students. You give one specific, actionable recommendation based on spending data. Keep it under 2 sentences. Be direct, not preachy. Never say you are an AI.",
        messages: [
          {
            role: "user",
            content: "My spending this week: Food delivery $180 (53%), Subscriptions $90 (26%), Shopping $34 (10%), Other $36 (11%). Total: $340. Last week I spent $210. Give me my One Change.",
          },
        ],
      }),
    })
      .then((r) => {
        console.log("[OneChange] HTTP status:", r.status)
        return r.json()
      })
      .then((data) => {
        console.log("[OneChange] Full response:", data)
        const text = data?.content?.[0]?.text
        console.log("[OneChange] Extracted text:", text)
        setNudge(text || FALLBACK)
      })
      .catch((err) => {
        console.error("[OneChange] Fetch error:", err)
        setNudge(FALLBACK)
      })
      .finally(() => setNudgeLoading(false))
  }, [])

  return (
    <div className="flex flex-col h-[844px]" style={{ backgroundColor: BG }}>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(4px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.4; }
          50%       { opacity: 0.7; }
        }
      `}</style>
      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto px-5 pt-12 pb-4">

        {/* Top bar */}
        <div className="flex items-center justify-between mb-7">
          <div>
            <p className="text-white/40 text-xs mb-0.5 tracking-wide uppercase">Dashboard</p>
            <p className="text-white text-lg font-semibold">Good morning, Samay</p>
          </div>
          <div
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
            style={{ backgroundColor: CARD }}
          >
            <span className="text-base leading-none">💎</span>
            <span className="text-white font-bold text-sm">{gems}</span>
          </div>
        </div>

        {/* Balance card */}
        <div
          className="rounded-2xl px-5 pt-5 pb-6 mb-4"
          style={{ backgroundColor: CARD }}
        >
          <p className="text-white/40 text-xs mb-1.5 tracking-wide uppercase">Total Balance</p>
          <p className="text-white text-4xl font-bold tracking-tight mb-4">$1,840.00</p>
          {/* Account pills */}
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            {accounts.map((acc) => (
              <div
                key={acc.name}
                className="flex-shrink-0 flex items-center gap-2 px-3 py-2 rounded-xl"
                style={{ backgroundColor: "#252525" }}
              >
                <div
                  className="w-5 h-5 rounded-full"
                  style={{ backgroundColor: GREEN + "33" }}
                />
                <div>
                  <p className="text-white text-xs font-medium leading-none">
                    {acc.name}{acc.label ? ` ${acc.label}` : ""}
                  </p>
                  <p className="text-white/40 text-xs mt-0.5">
                    ${acc.amount.toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* This week */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-white font-semibold text-base">This week</p>
            <p className="text-sm" style={{ color: GREEN }}>See all</p>
          </div>
          <div className="flex flex-col gap-2">
            {transactions.map((tx) => (
              <div
                key={tx.name}
                className="flex items-center justify-between px-4 py-3 rounded-2xl"
                style={{ backgroundColor: CARD }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: tx.color, color: tx.tint }}
                  >
                    {tx.icon}
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">{tx.name}</p>
                    <p className="text-white/40 text-xs">{tx.category}</p>
                  </div>
                </div>
                <p className="text-white font-semibold text-sm">
                  -${tx.amount.toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Subscriptions shortcut */}
        <button
          onClick={() => onNavigate("recurring")}
          className="w-full flex items-center justify-between px-4 py-3.5 rounded-2xl mb-4"
          style={{ backgroundColor: CARD }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: "#1a1a2e", color: "#818cf8" }}
            >
              <RepeatIcon />
            </div>
            <div className="text-left">
              <p className="text-white text-sm font-medium">Subscriptions</p>
              <p className="text-white/40 text-xs">$102.95/mo · 5 active</p>
            </div>
          </div>
          <ChevronIcon />
        </button>

        {/* Your One Change card */}
        {!dismissed && (
          <div
            className="rounded-2xl px-5 pt-5 pb-4 mb-2"
            style={{ backgroundColor: GREEN }}
          >
            <div className="flex items-start justify-between mb-2">
              <p className="text-[#0a2e22] text-xs font-bold uppercase tracking-widest">Your One Change</p>
              <div className="flex items-center gap-2 flex-shrink-0 ml-2">
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded-md leading-none"
                  style={{ backgroundColor: "rgba(10,46,34,0.15)", color: "#0a2e22" }}
                >
                  ✨ AI
                </span>
                <button
                  onClick={() => setDismissed(true)}
                  className="text-[#0a2e22]/50 text-lg leading-none -mt-0.5 hover:text-[#0a2e22]/80 transition-colors"
                  aria-label="Dismiss"
                >
                  ×
                </button>
              </div>
            </div>

            {nudgeLoading ? (
              <div className="mb-4 flex flex-col gap-2">
                <div
                  className="h-3 rounded-full w-full"
                  style={{ backgroundColor: "rgba(10,46,34,0.2)", animation: "pulse 1.4s ease-in-out infinite" }}
                />
                <div
                  className="h-3 rounded-full w-4/5"
                  style={{ backgroundColor: "rgba(10,46,34,0.2)", animation: "pulse 1.4s ease-in-out 0.2s infinite" }}
                />
              </div>
            ) : (
              <p
                className="text-[#0a2e22] text-sm leading-relaxed mb-4"
                style={{ animation: "fadeIn 0.5s ease-out forwards" }}
              >
                {nudge}
              </p>
            )}

            <button
              className="text-[#0a2e22] text-xs font-bold border border-[#0a2e22]/25 rounded-lg px-4 py-2 hover:bg-[#0a2e22]/10 transition-colors"
              onClick={() => setDismissed(true)}
            >
              Dismiss
            </button>
          </div>
        )}
      </div>

      {/* Bottom nav */}
      <div
        className="flex items-center justify-around px-2 py-3 border-t"
        style={{ backgroundColor: BG, borderColor: "#252525" }}
      >
        {navItems.map(({ label, icon, active, screen }) => (
          <button
            key={label}
            onClick={() => screen && onNavigate(screen)}
            className="flex flex-col items-center gap-1 px-4 py-1"
          >
            {icon(active)}
            <span
              className="text-[10px] font-medium"
              style={{ color: active ? GREEN : "#555" }}
            >
              {label}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
