import React from "react";
import { GitBranch, Layers, Workflow, Terminal, Sparkles } from "lucide-react";

function Features({ setView }) {
  const branches = [
    {
      icon: <Terminal size={20} />,
      title: "Core Kernel",
      desc: "The heartbeat of the console. Low-level optimization for maximum throughput.",
      side: "left",
    },
    {
      icon: <Layers size={20} />,
      title: "Modular UI",
      desc: "Dynamic glassmorphism components that adapt to your specific workflow needs.",
      side: "right",
    },
    {
      icon: <Workflow size={20} />,
      title: "Automation Engine",
      desc: "Branching logic paths that trigger complex sequences based on system events.",
      side: "left",
    },
    {
      icon: <GitBranch size={20} />,
      title: "Version Control",
      desc: "Native integration for tracking changes across your entire workspace environment.",
      side: "right",
    },
  ];

  return (
    <div className="w-full animate-in fade-in slide-in-from-bottom-8 duration-1000">
      {/* Header */}
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-7xl font-black tracking-tighter mb-4">
          System{" "}
          <span
            className="bg-clip-text text-transparent bg-gradient-to-r"
            style={{
              backgroundImage: `linear-gradient(to right, var(--nav-accent), #818cf8)`,
            }}
          >
            Architecture.
          </span>
        </h2>
        <p
          className="max-w-xl mx-auto opacity-70"
          style={{ color: "var(--nav-text-muted)" }}
        >
          Explore the branching infrastructure of the Personal Console
          ecosystem.
        </p>
      </div>

      {/* The Tree Structure */}
      <div className="relative max-w-5xl mx-auto">
        {/* The Central Trunk Line */}
        <div
          className="absolute left-1/2 top-0 bottom-0 w-1 -translate-x-1/2 opacity-20 hidden md:block"
          style={{ backgroundColor: "var(--nav-accent)" }}
        />

        <div className="flex flex-col gap-12 md:gap-0">
          {branches.map((branch, index) => (
            <div
              key={index}
              className={`flex items-center w-full mb-8 ${branch.side === "left" ? "md:flex-row-reverse" : "md:flex-row"}`}
            >
              {/* Content Card */}
              <div className="w-full md:w-1/2 flex justify-center px-4 cursor-pointer">
                <div
                  className="p-8 rounded-3xl border transition-all hover:scale-[1.03] duration-300 w-full group"
                  style={{
                    backgroundColor: "var(--nav-surface)",
                    borderColor: "var(--nav-border)",
                  }}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div
                      className="p-3 rounded-xl transition-colors"
                      style={{
                        backgroundColor: "var(--nav-bg-solid)",
                        color: "var(--nav-accent)",
                      }}
                    >
                      {branch.icon}
                    </div>
                    <h3 className="text-xl font-bold tracking-tight">
                      {branch.title}
                    </h3>
                  </div>
                  <p
                    className="text-sm leading-relaxed opacity-70"
                    style={{ color: "var(--nav-text-muted)" }}
                  >
                    {branch.desc}
                  </p>
                </div>
              </div>

              {/* Central Connector Node */}
              <div
                className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-4 hidden md:block"
                style={{
                  backgroundColor: "var(--nav-bg-solid)",
                  borderColor: "var(--nav-accent)",
                }}
              />

              {/* Empty Space for the other side */}
              <div className="hidden md:block md:w-1/2" />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Action */}
      <div className="mt-20 text-center">
        <button
          onClick={() => setView("signup")}
          className="px-8 py-3 rounded-full font-bold flex items-center gap-2 mx-auto transition-all hover:scale-105 active:scale-95 shadow-lg cursor-pointer"
          style={{
            backgroundImage: `linear-gradient(to right, var(--nav-accent), #818cf8)`,
            color: "var(--nav-text-inverted)",
          }}
        >
          Initialize Branch <Sparkles size={18} />
        </button>
      </div>
    </div>
  );
}

export default Features;
