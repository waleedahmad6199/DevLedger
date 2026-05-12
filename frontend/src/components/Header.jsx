import React, { useState, useEffect } from "react";

// Accept setView as a prop from Home.jsx
function Header({ setView }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [cartCount] = useState(0);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    const nextTheme = isDark ? "dark" : "light";
    setIsDark(!isDark);
    document.documentElement.setAttribute("data-theme", nextTheme);
  };

  // Target views instead of href paths
  const navLinks = [
    { name: "Home", target: "hero" },
    { name: "Contact", target: "contact" },
    { name: "About", target: "about" },
  ];

  const iconColor = isScrolled
    ? "var(--nav-text-main)"
    : "var(--nav-text-inverted)";

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 px-6 md:px-12 border-b-2 flex items-center justify-between
        ${isScrolled ? "h-16 shadow-lg backdrop-blur-md border-b border-white/10" : "h-24 bg-transparent"}`}
      style={{
        backgroundColor: isScrolled ? "var(--nav-bg-glass)" : "transparent",
      }}
    >
      {/* 1. Logo - Clicking this resets the view to Hero */}
      <div className="flex flex-row cursor-pointer group">
        <img
          src="./src/assets/logo.png"
          alt="Logo"
          className="w-12 h-12 mr-2"
        />

        <div
          onClick={() => {
            setView("hero");
            setIsOpen(false);
          }}
          className="z-50 flex flex-col leading-none cursor-pointer group"
        >
          <span
            className="text-2xl font-black tracking-tighter transition-colors duration-300"
            style={{ color: iconColor }}
          >
            PERSONAL
          </span>
          <span
            className="text-[10px] uppercase tracking-[0.3em] font-bold"
            style={{ color: "var(--nav-accent)" }}
          >
            Console
          </span>
        </div>
      </div>

      {/* 2. Desktop Navigation - Uses onClick instead of href */}
      <div className="hidden md:flex items-center gap-10">
        {navLinks.map((link) => (
          <button
            key={link.name}
            onClick={() => setView(link.target)}
            className="font-semibold relative group transition-colors duration-300 text-sm tracking-wide cursor-pointer bg-transparent border-none outline-none"
            style={{ color: iconColor }}
          >
            {link.name}
            <span
              className="absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full"
              style={{ backgroundColor: "var(--nav-accent)" }}
            />
          </button>
        ))}
      </div>

      {/* 3. Control Center */}
      <div className="flex items-center gap-3 md:gap-5 z-50">
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl transition-all hover:scale-110 active:scale-95 cursor-pointer"
          style={{ backgroundColor: "var(--nav-surface)", color: iconColor }}
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <button
          className="p-2 rounded-xl relative transition-all hover:scale-110 cursor-pointer active:scale-95"
          style={{ backgroundColor: "var(--nav-surface)", color: iconColor }}
        >
          <ShoppingCart size={20} />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center text-[10px] font-bold rounded-full text-white bg-red-500 animate-pulse">
              {cartCount}
            </span>
          )}
        </button>

        {/* User Profile - Swaps to Login View */}
        <button
          onClick={() => setView("login")}
          className="hidden sm:flex p-2 rounded-xl transition-all hover:scale-110 cursor-pointer bg-transparent border-none"
          style={{ backgroundColor: "var(--nav-surface)", color: iconColor }}
        >
          <User size={20} />
        </button>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 focus:outline-none cursor-pointer"
        >
          <div className="w-6 h-5 relative flex flex-col justify-between">
            <span
              className={`w-full h-0.5 rounded transition-all duration-300 ${isOpen ? "rotate-45 translate-y-2" : ""}`}
              style={{ backgroundColor: iconColor }}
            />
            <span
              className={`w-full h-0.5 rounded transition-opacity duration-300 ${isOpen ? "opacity-0" : "opacity-100"}`}
              style={{ backgroundColor: iconColor }}
            />
            <span
              className={`w-full h-0.5 rounded transition-all duration-300 ${isOpen ? "-rotate-45 -translate-y-2" : ""}`}
              style={{ backgroundColor: iconColor }}
            />
          </div>
        </button>
      </div>

      {/* 4. Mobile Overlay */}
      <div
        className={`fixed inset-0 bg-slate-950 transition-all duration-500 flex flex-col items-center justify-center gap-10 md:hidden z-[40]
        ${isOpen ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"}`}
      >
        {navLinks.map((link) => (
          <button
            key={link.name}
            className="text-4xl font-bold text-white hover:text-[var(--nav-accent)] transition-colors cursor-pointer bg-transparent border-none"
            onClick={() => {
              setView(link.target);
              setIsOpen(false);
            }}
          >
            {link.name}
          </button>
        ))}
        {/* Mobile Login Button */}
        <button
          onClick={() => {
            setView("login");
            setIsOpen(false);
          }}
          className="text-4xl font-bold text-white hover:text-[var(--nav-accent)] transition-colors cursor-pointer bg-transparent border-none"
        >
          Account
        </button>
      </div>
    </nav>
  );
}

// Icons remain the same as your provided code
const Sun = ({ size }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </svg>
);
const Moon = ({ size }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
  </svg>
);
const ShoppingCart = ({ size }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="8" cy="21" r="1" />
    <circle cx="19" cy="21" r="1" />
    <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
  </svg>
);
const User = ({ size }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

export default Header;
