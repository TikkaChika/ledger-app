import { useState } from "react"

const GREEN = "#00e5a0"
const BG = "#141414"
const CARD = "#1c1c1c"

function BackIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M19 12H5" />
      <path d="M12 19l-7-7 7-7" />
    </svg>
  )
}

function ChevronIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <path d="M9 18l6-6-6-6" />
    </svg>
  )
}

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

const INITIAL_SUBS = [
  { id: 1, name: "Hulu", amount: 15.99, cycle: "mo", lastCharged: "Apr 12", unused: true, unusedFor: "6 weeks" },
  { id: 2, name: "Adobe Creative Cloud", amount: 54.99, cycle: "mo", lastCharged: "Apr 1", unused: false },
  { id: 3, name: "Spotify", amount: 9.99, cycle: "mo", lastCharged: "Apr 28", unused: false },
  { id: 4, name: "Amazon Prime", amount: 14.99, cycle: "mo", lastCharged: "Apr 3", unused: false },
  { id: 5, name: "Duolingo Plus", amount: 6.99, cycle: "mo", lastCharged: "Mar 30", unused: true, unusedFor: "9 weeks" },
]

const navItems = [
  { label: "Home",    icon: () => <HomeIcon />,    screen: "dashboard" },
  { label: "Pulse",   icon: () => <PulseIcon />,   screen: "pulse" },
  { label: "Ledge",   icon: () => <LedgeIcon />,   screen: "ledger" },
  { label: "Profile", icon: () => <ProfileIcon />, screen: null },
]

export default function Recurring({ onNavigate }) {
  const [subs, setSubs] = useState(INITIAL_SUBS)

  const total = subs.reduce((sum, s) => sum + s.amount, 0).toFixed(2)

  function cancel(id) {
    setSubs((prev) => prev.filter((s) => s.id !== id))
  }

  return (
    <div className="flex flex-col h-[844px]" style={{ backgroundColor: BG }}>
      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto px-5 pt-12 pb-4">

        {/* Header */}
        <div className="relative flex items-center justify-center mb-2">
          <button
            onClick={() => onNavigate("dashboard")}
            className="absolute left-0 flex items-center justify-center w-9 h-9 rounded-xl transition-colors"
            style={{ backgroundColor: CARD, color: "white" }}
          >
            <BackIcon />
          </button>
          <h1 className="text-white text-lg font-semibold">Subscriptions</h1>
        </div>

        {/* Subtitle */}
        <p className="text-white/40 text-sm text-center mb-7">
          We found these recurring charges on your accounts
        </p>

        {/* Subscription cards */}
        <div className="flex flex-col gap-3">
          {subs.map((sub) => (
            <div
              key={sub.id}
              className="flex items-center justify-between px-4 py-4 rounded-2xl"
              style={{ backgroundColor: CARD }}
            >
              {/* Left: info */}
              <div className="flex-1 min-w-0 mr-3">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="text-white text-sm font-semibold">{sub.name}</span>
                  {sub.unused && (
                    <span
                      className="text-[10px] font-bold px-1.5 py-0.5 rounded-md leading-none"
                      style={{ backgroundColor: "#f97316" + "22", color: "#f97316" }}
                    >
                      Unused
                    </span>
                  )}
                </div>
                <p className="text-white/40 text-xs">
                  ${sub.amount.toFixed(2)}/{sub.cycle}
                  <span className="mx-1.5 opacity-40">·</span>
                  Last charged {sub.lastCharged}
                </p>
                {sub.unused && (
                  <p className="text-[11px] mt-1" style={{ color: "#f97316" + "cc" }}>
                    Not used in {sub.unusedFor}
                  </p>
                )}
              </div>

              {/* Right: Cancel button */}
              <button
                onClick={() => cancel(sub.id)}
                className="flex-shrink-0 text-xs font-semibold px-3 py-1.5 rounded-lg border transition-colors"
                style={{
                  color: "#ef4444",
                  borderColor: "#ef4444" + "44",
                  backgroundColor: "#ef4444" + "11",
                }}
              >
                Cancel?
              </button>
            </div>
          ))}

          {subs.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 gap-3">
              <p className="text-white/30 text-sm">No active subscriptions</p>
            </div>
          )}
        </div>
      </div>

      {/* Summary bar */}
      <div
        className="px-5 py-4 border-t"
        style={{ backgroundColor: CARD, borderColor: "#252525" }}
      >
        <p className="text-white/50 text-sm text-center">
          You're spending{" "}
          <span className="font-bold" style={{ color: GREEN }}>
            ${total}/mo
          </span>{" "}
          on subscriptions
        </p>
      </div>

      {/* Bottom nav */}
      <div
        className="flex items-center justify-around px-2 py-3 border-t"
        style={{ backgroundColor: BG, borderColor: "#252525" }}
      >
        {navItems.map(({ label, icon, screen }) => (
          <button
            key={label}
            onClick={() => screen && onNavigate(screen)}
            className="flex flex-col items-center gap-1 px-4 py-1"
          >
            {icon()}
            <span className="text-[10px] font-medium" style={{ color: "#555" }}>
              {label}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
