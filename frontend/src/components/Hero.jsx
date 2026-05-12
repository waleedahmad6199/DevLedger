import SignupForm from "../pages/Auth/Signup";
import LoginForm from "../pages/Auth/login";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Features from "../pages/Features";

function Hero({ activeView, setActiveView }) {
  return (
    <main className="flex-1 flex flex-col items-center justify-center px-6 pt-32 pb-20">
      <div className="w-full max-w-7xl transition-all duration-500 transform">
        {/* 1. HERO VIEW */}
        {activeView === "hero" && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 text-center mt-24">
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6 leading-tight">
              Welcome to the{" "}
              <span
                className="bg-clip-text text-transparent bg-gradient-to-r"
                style={{
                  backgroundImage: `linear-gradient(to right, var(--nav-accent), #818cf8)`,
                }}
              >
                Console.
              </span>
            </h1>
            <p
              className="max-w-xl mx-auto text-lg md:text-xl opacity-70 mb-10"
              style={{ color: "var(--nav-text-muted)" }}
            >
              The ultimate workstation for modern developers. Built for speed,
              themed for style.
            </p>
            <button
              onClick={() => setActiveView("signup")}
              className="group relative px-10 py-4 rounded-full font-bold transition-all hover:scale-105 active:scale-95 mb-36 shadow-2xl cursor-pointer overflow-hidden"
              style={{
                backgroundImage: `linear-gradient(to right, var(--nav-accent), #818cf8)`,
                color: "var(--nav-text-inverted)",
              }}
            >
              <span className="relative z-10">Get Started</span>
              <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </button>
            <Features />
          </div>
        )}

        {/* 2. LOGIN VIEW */}
        {activeView === "login" && (
          <div className="animate-in zoom-in-95 duration-500">
            <LoginForm setView={setActiveView} />
          </div>
        )}

        {/* 3. SIGNUP VIEW */}
        {activeView === "signup" && (
          <div className="animate-in zoom-in-95 duration-500">
            <SignupForm setView={setActiveView} />
          </div>
        )}

        {activeView === "about" && (
          <div className="animate-in zoom-in-95 duration-500">
            <About setView={setActiveView} />
          </div>
        )}

        {activeView === "contact" && (
          <div className="animate-in zoom-in-95 duration-500">
            <Contact setView={setActiveView} />
          </div>
        )}
      </div>
    </main>
  );
}

export default Hero;
