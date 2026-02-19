import Hero from "./components/Hero";
import Problem from "./components/Problem";
import Solution from "./components/Solution";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import Philosophy from "./components/Philosophy";
import Audience from "./components/Audience";
import EarlyAccess from "./components/EarlyAccess";

function App() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50 overflow-x-hidden selection:bg-blue-500/30">
      <Hero />
      <Problem />
      <Solution />
      <Features />
      <HowItWorks />
      <Philosophy />
      <Audience />
      <EarlyAccess />
    </main>
  );
}

export default App;
