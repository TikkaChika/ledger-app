export default function Onboarding({ onComplete }) {
  const props = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
        </svg>
      ),
      title: "Connect everything",
      desc: "Link your accounts, cards, and subscriptions in one place.",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
          <polyline points="9 11 12 14 22 4" />
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </svg>
      ),
      title: "One change at a time",
      desc: "Small, actionable nudges that actually fit your life.",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ),
      title: "Earn gems",
      desc: "Hit your goals and collect rewards along the way.",
    },
  ]

  return (
    <div className="flex flex-col h-full min-h-[844px] px-8 pt-16 pb-10" style={{ backgroundColor: "#141414" }}>
      {/* Logo */}
      <div className="flex items-center gap-2 mb-12">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: "#00e5a0" }}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="#141414" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
            <path d="M12 2L2 7l10 5 10-5-10-5z" />
            <path d="M2 17l10 5 10-5" />
            <path d="M2 12l10 5 10-5" />
          </svg>
        </div>
        <span className="text-white text-2xl font-bold tracking-tight">Ledger</span>
      </div>

      {/* Headline */}
      <div className="mb-14">
        <h1 className="text-white text-4xl font-bold leading-tight mb-3">
          Your money,<br />
          <span style={{ color: "#00e5a0" }}>finally clear.</span>
        </h1>
        <p className="text-white/50 text-base leading-relaxed">
          Built for college students who want to spend smarter without the spreadsheet.
        </p>
      </div>

      {/* Value props */}
      <div className="flex flex-col gap-7 flex-1">
        {props.map(({ icon, title, desc }) => (
          <div key={title} className="flex items-start gap-4">
            <div
              className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center mt-0.5"
              style={{ backgroundColor: "#00e5a01a", color: "#00e5a0" }}
            >
              {icon}
            </div>
            <div>
              <p className="text-white font-semibold text-base mb-0.5">{title}</p>
              <p className="text-white/45 text-sm leading-relaxed">{desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <button
        onClick={onComplete}
        className="w-full py-4 rounded-2xl text-base font-bold tracking-wide transition-opacity active:opacity-80"
        style={{ backgroundColor: "#00e5a0", color: "#141414" }}
      >
        Get started
      </button>
    </div>
  )
}
