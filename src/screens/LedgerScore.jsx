import { useState, useRef } from "react"

const GREEN = "#00e5a0"
const BG = "#141414"
const CARD = "#1c1c1c"

// Ring math: r=80, center=(100,100)
const RADIUS = 80
const CIRC = 2 * Math.PI * RADIUS          // 502.65
const OFFSET_61 = CIRC * (1 - 0.61)        // 196.03 — dashoffset for 61%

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

function LedgeIcon({ active }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke={active ? GREEN : "#555"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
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

function ShareIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
    </svg>
  )
}

const scoreEvents = [
  { emoji: "💎", label: "Weekly Truth Check completed", pts: "+4 pts", positive: true },
  { emoji: "📊", label: "Spending pulse opened",        pts: "+2 pts", positive: true },
  { emoji: "⚠️", label: "Food delivery over budget",    pts: "−2 pts", positive: false },
  { emoji: "🔗", label: "All accounts synced",          pts: "+1 pt",  positive: true },
]

// Line chart data
const WEEKS   = ["W1", "W2", "W3", "W4", "W5", "W6"]
const SCORES  = [48, 52, 55, 57, 57, 61]
const MIN_S   = 48
const MAX_S   = 61
const RANGE_S = MAX_S - MIN_S   // 13

// SVG chart layout
const C_W = 300   // chart data width
const C_H = 80    // chart data height
const PAD_L = 20
const PAD_T = 20
const PAD_B = 30
const VIEW_W = PAD_L + C_W + PAD_L          // 340
const VIEW_H = PAD_T + C_H + PAD_B          // 130

function chartX(i) { return PAD_L + (i / (WEEKS.length - 1)) * C_W }
function chartY(s) { return PAD_T + (1 - (s - MIN_S) / RANGE_S) * C_H }

const points = SCORES.map((s, i) => `${chartX(i)},${chartY(s)}`).join(" ")

export default function LedgerScore({ onNavigate }) {
  const [showToast, setShowToast] = useState(false)
  const toastTimer = useRef(null)

  function handleShare() {
    navigator.clipboard
      .writeText("Ledger Score · 61/100 — Week of Apr 28 – May 4")
      .catch(() => {})
    setShowToast(true)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setShowToast(false), 2000)
  }

  return (
    <div className="relative flex flex-col h-[844px]" style={{ backgroundColor: BG }}>
      <style>{`
        @keyframes ringFill {
          from { stroke-dashoffset: ${CIRC.toFixed(2)}; }
          to   { stroke-dashoffset: ${OFFSET_61.toFixed(2)}; }
        }
        @keyframes toastIn {
          from { transform: translateY(12px); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }
      `}</style>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto px-5 pt-12 pb-4">

        {/* Header */}
        <h1 className="text-white text-xl font-bold text-center mb-1">Ledger Score</h1>
        <p className="text-white/40 text-sm text-center mb-8">
          Your financial self-awareness score
        </p>

        {/* Score ring */}
        <div className="flex flex-col items-center mb-8">
          <div className="relative w-48 h-48 flex items-center justify-center">
            <svg
              viewBox="0 0 200 200"
              className="absolute inset-0 w-full h-full -rotate-90"
            >
              {/* Background track */}
              <circle
                cx="100" cy="100" r={RADIUS}
                fill="none"
                stroke="#2a2a2a"
                strokeWidth="10"
              />
              {/* Green progress arc */}
              <circle
                cx="100" cy="100" r={RADIUS}
                fill="none"
                stroke={GREEN}
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={`${CIRC.toFixed(2)}`}
                strokeDashoffset={`${OFFSET_61.toFixed(2)}`}
                style={{ animation: "ringFill 1.2s cubic-bezier(0.22,1,0.36,1) forwards" }}
              />
            </svg>
            {/* Text inside ring */}
            <div className="flex items-baseline gap-0.5 z-10">
              <span className="text-white text-5xl font-bold tracking-tight">61</span>
              <span className="text-white/40 text-lg">/100</span>
            </div>
          </div>
          <p className="text-sm font-semibold mt-3" style={{ color: GREEN }}>
            +4 pts this week
          </p>
        </div>

        {/* What moves your score */}
        <div className="mb-4">
          <p className="text-white font-semibold text-base mb-3">What moves your score</p>
          <div className="flex flex-col gap-2">
            {scoreEvents.map((ev) => (
              <div
                key={ev.label}
                className="flex items-center justify-between px-4 py-3.5 rounded-2xl"
                style={{ backgroundColor: CARD }}
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg leading-none">{ev.emoji}</span>
                  <span className="text-white/80 text-sm">{ev.label}</span>
                </div>
                <span
                  className="text-sm font-bold flex-shrink-0 ml-3"
                  style={{ color: ev.positive ? GREEN : "#ef4444" }}
                >
                  {ev.pts}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Score history */}
        <div className="mb-4">
          <p className="text-white font-semibold text-base mb-3">Score history</p>
          <div className="rounded-2xl px-4 py-4" style={{ backgroundColor: CARD }}>
            <svg
              viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
              className="w-full"
              style={{ height: 130 }}
            >
              {/* Line */}
              <polyline
                points={points}
                fill="none"
                stroke={GREEN}
                strokeWidth="2"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
              {/* Gradient area under line */}
              <defs>
                <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={GREEN} stopOpacity="0.15" />
                  <stop offset="100%" stopColor={GREEN} stopOpacity="0" />
                </linearGradient>
              </defs>
              <polygon
                points={`${points} ${chartX(5)},${PAD_T + C_H} ${chartX(0)},${PAD_T + C_H}`}
                fill="url(#areaGrad)"
              />
              {/* Dots + score labels */}
              {SCORES.map((s, i) => (
                <g key={i}>
                  <circle cx={chartX(i)} cy={chartY(s)} r="4" fill={GREEN} />
                  <text
                    x={chartX(i)} y={chartY(s) - 9}
                    textAnchor="middle"
                    fontSize="9"
                    fill="#555"
                  >
                    {s}
                  </text>
                </g>
              ))}
              {/* Week labels */}
              {WEEKS.map((w, i) => (
                <text
                  key={w}
                  x={chartX(i)} y={VIEW_H - 4}
                  textAnchor="middle"
                  fontSize="10"
                  fill="#555"
                >
                  {w}
                </text>
              ))}
            </svg>
          </div>
        </div>

        {/* Share card */}
        <div
          className="rounded-2xl px-5 py-5 mb-2 flex items-center justify-between"
          style={{
            backgroundColor: CARD,
            border: `1.5px solid ${GREEN}44`,
          }}
        >
          <div>
            <p className="text-white font-bold text-base">Ledger Score · 61/100</p>
            <p className="text-white/40 text-xs mt-0.5">Week of Apr 28 – May 4</p>
          </div>
          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold flex-shrink-0 ml-4 transition-opacity active:opacity-70"
            style={{ backgroundColor: GREEN, color: BG }}
          >
            <ShareIcon />
            Share
          </button>
        </div>
      </div>

      {/* Bottom nav */}
      <div
        className="flex items-center justify-around px-2 py-3 border-t"
        style={{ backgroundColor: BG, borderColor: "#252525" }}
      >
        {[
          { label: "Home",    icon: <HomeIcon />,         screen: "dashboard" },
          { label: "Pulse",   icon: <PulseIcon />,        screen: "pulse" },
          { label: "Ledge",   icon: <LedgeIcon active />, screen: null },
          { label: "Profile", icon: <ProfileIcon />,      screen: "ledgeChat" },
        ].map(({ label, icon, screen }) => (
          <button
            key={label}
            onClick={() => screen && onNavigate(screen)}
            className="flex flex-col items-center gap-1 px-4 py-1"
          >
            {icon}
            <span
              className="text-[10px] font-medium"
              style={{ color: label === "Ledge" ? GREEN : "#555" }}
            >
              {label}
            </span>
          </button>
        ))}
      </div>

      {/* Toast */}
      {showToast && (
        <div
          className="absolute left-1/2 -translate-x-1/2 bottom-20 z-50 px-4 py-2.5 rounded-xl text-sm font-semibold"
          style={{
            backgroundColor: "#252525",
            color: "white",
            animation: "toastIn 0.2s ease-out forwards",
            whiteSpace: "nowrap",
          }}
        >
          ✓ Copied to clipboard!
        </div>
      )}
    </div>
  )
}
