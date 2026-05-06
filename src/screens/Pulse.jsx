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

function PulseIcon({ active }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke={active ? GREEN : "#555"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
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

function WarningIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5 inline-block">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  )
}

function ArrowUpIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <line x1="12" y1="19" x2="12" y2="5" />
      <polyline points="5 12 12 5 19 12" />
    </svg>
  )
}

function ArrowDownIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <line x1="12" y1="5" x2="12" y2="19" />
      <polyline points="19 12 12 19 5 12" />
    </svg>
  )
}

const categories = [
  { name: "Food delivery", amount: 180, pct: 53, color: "#ef4444" },
  { name: "Subscriptions", amount: 90, pct: 26, color: "#8b5cf6" },
  { name: "Shopping", amount: 34, pct: 10, color: "#3b82f6" },
  { name: "Other", amount: 36, pct: 11, color: "#555" },
]

const FALLBACK_QUIZ = {
  question: "What % of your spending was food delivery this week?",
  options: [
    { id: "a", label: "A", value: "28%" },
    { id: "b", label: "B", value: "41%" },
    { id: "c", label: "C", value: "53%" },
    { id: "d", label: "D", value: "67%" },
  ],
  correctId: "c",
  explanation: "You spent 53% ($180) on food delivery — more than half your weekly budget on one category.",
}

export default function Pulse({ onNavigate, gems, onAddGems }) {
  const [selected, setSelected] = useState(null)
  const [gemsAwarded, setGemsAwarded] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [quizLoading, setQuizLoading] = useState(true)
  const [quizData, setQuizData] = useState(null)
  const timerRef = useRef(null)

  useEffect(() => {
    const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY
    if (!apiKey) {
      setQuizData(FALLBACK_QUIZ)
      setQuizLoading(false)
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
        system: "You are a financial literacy quiz generator. Generate one multiple choice question based on spending data. Respond in JSON only, no markdown, no backticks. Format: { question: string, options: [{ id: string, label: string, value: string }], correctId: string, explanation: string }",
        messages: [
          {
            role: "user",
            content: "Spending this week: Food delivery $180 (53%), Subscriptions $90 (26%), Shopping $34 (10%), Other $36 (11%). Total $340. Generate one MCQ question testing awareness of these numbers.",
          },
        ],
      }),
    })
      .then((r) => r.json())
      .then((data) => {
        const raw = data?.content?.[0]?.text
        const parsed = JSON.parse(raw)
        setQuizData(parsed)
      })
      .catch(() => setQuizData(FALLBACK_QUIZ))
      .finally(() => setQuizLoading(false))
  }, [])

  function handleAnswer(id) {
    if (selected !== null) return
    setSelected(id)
    if (id === quizData?.correctId && !gemsAwarded) {
      onAddGems(30)
      setGemsAwarded(true)
      timerRef.current = setTimeout(() => setShowModal(true), 1000)
    }
  }

  function dismissModal() {
    clearTimeout(timerRef.current)
    setShowModal(false)
  }

  const isAnswered = selected !== null
  const isCorrect = selected === quizData?.correctId

  return (
    <div className="relative flex flex-col h-[844px]" style={{ backgroundColor: BG }}>
      <style>{`
        @keyframes gemPop {
          0%   { transform: scale(0) rotate(-20deg); opacity: 0; }
          65%  { transform: scale(1.18) rotate(6deg); opacity: 1; }
          100% { transform: scale(1) rotate(0deg); opacity: 1; }
        }
        @keyframes slideUp {
          from { transform: translateY(64px); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }
        @keyframes shimmer {
          0%, 100% { opacity: 0.4; }
          50%       { opacity: 0.7; }
        }
      `}</style>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto px-5 pt-12 pb-4">

        {/* Header */}
        <div className="flex items-center justify-between mb-1">
          <h1 className="text-white text-xl font-bold">Weekly Pulse</h1>
          <div
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
            style={{ backgroundColor: CARD }}
          >
            <span className="text-base leading-none">💎</span>
            <span className="text-white font-bold text-sm">{gems}</span>
          </div>
        </div>
        <p className="text-white/40 text-sm mb-6">Apr 28 – May 4</p>

        {/* Summary card */}
        <div
          className="rounded-2xl px-5 py-6 mb-4 text-center"
          style={{ backgroundColor: CARD }}
        >
          <p className="text-white/40 text-sm mb-1">You spent</p>
          <p className="text-white text-5xl font-bold tracking-tight mb-1">$340.00</p>
          <p className="text-white/40 text-sm mb-4">this week</p>
          <div
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold"
            style={{ backgroundColor: "#f9731611", color: "#f97316" }}
          >
            <WarningIcon />
            Your highest week this month
          </div>
        </div>

        {/* Where it went */}
        <div className="mb-4">
          <p className="text-white font-semibold text-base mb-3">Where it went</p>
          <div
            className="rounded-2xl px-4 py-2 flex flex-col gap-4"
            style={{ backgroundColor: CARD }}
          >
            {categories.map((cat) => (
              <div key={cat.name} className="py-2">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white text-sm font-medium">{cat.name}</span>
                  <span className="text-white/60 text-sm font-semibold">${cat.amount}</span>
                </div>
                <div className="h-1.5 rounded-full w-full" style={{ backgroundColor: "#2a2a2a" }}>
                  <div
                    className="h-1.5 rounded-full"
                    style={{ width: `${cat.pct}%`, backgroundColor: cat.color }}
                  />
                </div>
                <p className="text-white/30 text-xs mt-1">{cat.pct}%</p>
              </div>
            ))}
          </div>
        </div>

        {/* This week vs last week */}
        <div className="mb-4">
          <p className="text-white font-semibold text-base mb-3">This week vs last week</p>
          <div className="rounded-2xl px-4 py-4" style={{ backgroundColor: CARD }}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="text-white/40 text-sm w-20">This week</span>
                <span
                  className="flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: "#ef444422", color: "#ef4444" }}
                >
                  <ArrowUpIcon />
                </span>
              </div>
              <span className="text-white font-bold">$340</span>
            </div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="text-white/40 text-sm w-20">Last week</span>
                <span
                  className="flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: "#00e5a022", color: GREEN }}
                >
                  <ArrowDownIcon />
                </span>
              </div>
              <span className="text-white font-bold">$210</span>
            </div>
            <div className="h-px w-full mb-4" style={{ backgroundColor: "#2a2a2a" }} />
            <div className="flex items-center justify-between">
              <span className="text-white/40 text-sm">Difference</span>
              <span className="font-bold" style={{ color: "#ef4444" }}>
                +$130{" "}
                <span className="text-xs font-semibold">(+62%)</span>
              </span>
            </div>
          </div>
        </div>

        {/* Weekly Truth Check */}
        <div className="mb-2 rounded-2xl overflow-hidden" style={{ backgroundColor: CARD }}>
          <div className="flex items-start justify-between px-4 pt-4 pb-3">
            <div>
              <p className="text-white/40 text-xs font-bold uppercase tracking-widest mb-1">Weekly Truth Check</p>
              <p className="text-white text-sm font-semibold">Test your knowledge</p>
            </div>
            <div
              className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold flex-shrink-0 ml-3"
              style={{ backgroundColor: GREEN + "22", color: GREEN }}
            >
              💎 +30
            </div>
          </div>

          <div className="px-4 pb-3">
            {quizLoading ? (
              <div className="h-4 rounded-full w-4/5" style={{ backgroundColor: "#2a2a2a", animation: "shimmer 1.4s ease-in-out infinite" }} />
            ) : (
              <p className="text-white/70 text-sm leading-relaxed">{quizData?.question}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2 px-4 pb-4">
            {quizLoading
              ? Array.from({ length: 4 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-11 rounded-xl"
                    style={{ backgroundColor: "#252525", animation: `shimmer 1.4s ease-in-out ${i * 0.1}s infinite` }}
                  />
                ))
              : quizData?.options.map((opt) => {
                  let bg = "#252525"
                  let textColor = "white"
                  let opacity = 1

                  if (isAnswered) {
                    if (opt.id === quizData.correctId) {
                      bg = GREEN + "22"
                      textColor = GREEN
                    } else if (opt.id === selected) {
                      bg = "#ef444422"
                      textColor = "#ef4444"
                    } else {
                      opacity = 0.35
                    }
                  }

                  return (
                    <button
                      key={opt.id}
                      onClick={() => handleAnswer(opt.id)}
                      disabled={isAnswered}
                      className="flex items-center gap-2 px-3 py-3 rounded-xl text-left transition-all"
                      style={{ backgroundColor: bg, opacity }}
                    >
                      <span
                        className="text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{
                          backgroundColor:
                            isAnswered && opt.id === quizData.correctId ? GREEN
                            : isAnswered && opt.id === selected ? "#ef4444"
                            : "#3a3a3a",
                          color:
                            isAnswered && (opt.id === quizData.correctId || opt.id === selected) ? "white" : "#aaa",
                        }}
                      >
                        {opt.label}
                      </span>
                      <span className="text-sm font-medium" style={{ color: textColor }}>{opt.value}</span>
                    </button>
                  )
                })
            }
          </div>

          {isAnswered && (
            <div
              className="mx-4 mb-4 px-4 py-3 rounded-xl text-sm leading-relaxed"
              style={{
                backgroundColor: isCorrect ? GREEN + "15" : "#ef444415",
                color: isCorrect ? GREEN : "#ef4444",
                borderLeft: `3px solid ${isCorrect ? GREEN : "#ef4444"}`,
              }}
            >
              {isCorrect
                ? quizData?.explanation
                : `Not quite. ${quizData?.options.find((o) => o.id === quizData?.correctId)?.value} is correct.`}
            </div>
          )}
        </div>
      </div>

      {/* Bottom nav */}
      <div
        className="flex items-center justify-around px-2 py-3 border-t"
        style={{ backgroundColor: BG, borderColor: "#252525" }}
      >
        {[
          { label: "Home", icon: <HomeIcon />, screen: "dashboard" },
          { label: "Pulse", icon: <PulseIcon active />, screen: null },
          { label: "Ledge", icon: <LedgeIcon />, screen: "ledger" },
          { label: "Profile", icon: <ProfileIcon />, screen: "ledgeChat" },
        ].map(({ label, icon, screen }) => (
          <button
            key={label}
            onClick={() => screen && onNavigate(screen)}
            className="flex flex-col items-center gap-1 px-4 py-1"
          >
            {icon}
            <span
              className="text-[10px] font-medium"
              style={{ color: label === "Pulse" ? GREEN : "#555" }}
            >
              {label}
            </span>
          </button>
        ))}
      </div>

      {/* Celebration modal */}
      {showModal && (
        <div
          className="absolute inset-0 z-50 flex items-center justify-center px-6"
          style={{ backgroundColor: "rgba(0,0,0,0.85)" }}
        >
          <div
            className="w-full rounded-3xl px-6 pt-8 pb-6"
            style={{
              backgroundColor: BG,
              animation: "slideUp 0.3s cubic-bezier(0.22,1,0.36,1) forwards",
            }}
          >
            {/* Animated gem */}
            <div className="flex justify-center mb-3">
              <span
                className="text-6xl leading-none select-none"
                style={{ animation: "gemPop 0.4s cubic-bezier(0.34,1.56,0.64,1) forwards" }}
              >
                💎
              </span>
            </div>

            {/* +30 Gems */}
            <p
              className="text-center text-3xl font-bold mb-1"
              style={{ color: GREEN }}
            >
              +30 Gems
            </p>

            {/* Title */}
            <p className="text-white text-center text-lg font-bold mb-3">
              Weekly Truth Check Complete
            </p>

            {/* Subtext */}
            <p className="text-white/40 text-center text-sm leading-relaxed mb-6">
              You knew exactly where your money went. That's the first step to changing it.
            </p>

            {/* Divider */}
            <div
              className="h-px w-full mb-5"
              style={{ backgroundColor: GREEN + "40" }}
            />

            {/* Ledger Score row */}
            <div className="flex items-center justify-between mb-6">
              <span className="text-white text-sm font-medium">🏆 Your score went up</span>
              <span className="text-sm font-bold" style={{ color: GREEN }}>
                +4 pts → 61
              </span>
            </div>

            {/* Keep going button */}
            <button
              onClick={dismissModal}
              className="w-full py-4 rounded-2xl text-base font-bold transition-opacity active:opacity-80"
              style={{ backgroundColor: GREEN, color: BG }}
            >
              Keep going
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
