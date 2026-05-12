import { useState } from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import PersonalConsole from "./Console";
import Footer from "../components/Footer";

function Home() {
  const [activeView, setActiveView] = useState("hero");

  return (
    <div className="flex flex-col min-h-screen w-full transition-all duration-500 ease-in-out bg-[var(--nav-bg-solid)] text-[var(--nav-text-main)]">
      <Header setView={setActiveView} />
      <Hero activeView={activeView} setActiveView={setActiveView} />
      <PersonalConsole activeView={activeView} />
      <Footer />
    </div>
  );
}

export default Home;
