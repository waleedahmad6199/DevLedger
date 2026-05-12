import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Shield, Zap, Cpu, Code2 } from "lucide-react";

function About({ setView }) {
  const values = [
    {
      icon: <Zap size={24} />,
      title: "High Performance",
      desc: "Engineered for speed with zero-latency interactions and optimized workflows.",
    },
    {
      icon: <Shield size={24} />,
      title: "Secure by Design",
      desc: "Enterprise-grade encryption ensuring your personal console data stays private.",
    },
    {
      icon: <Cpu size={24} />,
      title: "Modular Logic",
      desc: "Customize your environment with flexible blocks designed for your specific tech stack.",
    },
    {
      icon: <Code2 size={24} />,
      title: "Developer First",
      desc: "Built by developers, for developers. Clean APIs and intuitive command structures.",
    },
  ];

  return (
    <div
      className="flex flex-col min-h-screen w-full transition-all duration-500 ease-in-out"
      style={{
        backgroundColor: "var(--nav-bg-solid)",
        color: "var(--nav-text-main)",
      }}
    >
      <main className="flex-grow pt-32 pb-20 px-6 w-full md:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <section className="mb-24 text-center md:text-left">
            <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-8 leading-tight animate-in fade-in slide-in-from-bottom-6 duration-700">
              Behind the <br />
              <span
                className="bg-clip-text text-transparent bg-gradient-to-r"
                style={{
                  backgroundImage: `linear-gradient(to right, var(--nav-accent), #818cf8)`,
                }}
              >
                Console Era.
              </span>
            </h1>
            <p
              className="max-w-2xl text-xl opacity-70 leading-relaxed"
              style={{ color: "var(--nav-text-muted)" }}
            >
              Personal Console was born from a simple need: an elegant, unified
              workspace that doesn't sacrifice power for beauty. We believe your
              digital environment should be as fast as your thoughts.
            </p>
          </section>

          {/* Value Grid */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
            {values.map((item, index) => (
              <div
                key={index}
                className="p-8 rounded-3xl border transition-all hover:scale-105 duration-300 group cursor-pointer"
                style={{
                  backgroundColor: "var(--nav-surface)",
                  borderColor: "var(--nav-border)",
                }}
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6 transition-colors"
                  style={{
                    backgroundColor: "var(--nav-bg-solid)",
                    color: "var(--nav-accent)",
                  }}
                >
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 tracking-tight">
                  {item.title}
                </h3>
                <p
                  className="text-sm leading-relaxed opacity-70"
                  style={{ color: "var(--nav-text-muted)" }}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </section>

          {/* Bottom CTA Section */}
          <section
            className="rounded-[3rem] p-12 text-center relative overflow-hidden shadow-2xl"
            style={{
              backgroundColor: "var(--nav-surface)",
              border: "1px solid var(--nav-border)",
            }}
          >
            <div className="relative z-10">
              <h2 className="text-4xl font-black mb-6 tracking-tight">
                Ready to elevate your workflow?
              </h2>
              <button
                onClick={() => setView("signup")}
                className="px-10 py-4 rounded-full font-bold transition-all hover:scale-105 active:scale-95 cursor-pointer"
                style={{
                  backgroundImage: `linear-gradient(to right, var(--nav-accent), #818cf8)`,
                  color: "var(--nav-text-inverted)",
                }}
              >
                Initialize Your Console
              </button>
            </div>
            {/* Subtle background decoration */}
            <div
              className="absolute top-0 right-0 w-64 h-64 blur-[100px] opacity-20 rounded-full"
              style={{ backgroundColor: "var(--nav-accent)" }}
            />
          </section>
        </div>
      </main>
    </div>
  );
}

export default About;
