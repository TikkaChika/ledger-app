import { useState } from "react"
import Onboarding from "./screens/Onboarding"
import Dashboard from "./screens/Dashboard"
import Recurring from "./screens/Recurring"
import Pulse from "./screens/Pulse"
import LedgerScore from "./screens/LedgerScore"
import LedgeChat from "./screens/LedgeChat"

function App() {
  const [screen, setScreen] = useState("onboarding")
  const [gems, setGems] = useState(240)

  function addGems(n) {
    setGems((g) => g + n)
  }

  return (
    <div className="min-h-screen bg-[#0f0f0f] flex items-center justify-center">
      <div className="w-[390px] min-h-[844px] bg-[#141414] rounded-[40px] overflow-hidden relative shadow-2xl">
        {screen === "onboarding"  && <Onboarding onComplete={() => setScreen("dashboard")} />}
        {screen === "dashboard"   && <Dashboard onNavigate={setScreen} gems={gems} />}
        {screen === "recurring"   && <Recurring onNavigate={setScreen} />}
        {screen === "pulse"       && <Pulse onNavigate={setScreen} gems={gems} onAddGems={addGems} />}
        {screen === "ledger"      && <LedgerScore onNavigate={setScreen} />}
        {screen === "ledgeChat"   && <LedgeChat onNavigate={setScreen} gems={gems} />}
      </div>
    </div>
  )
}

export default App
