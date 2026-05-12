import React, { useState } from "react";
import { Mail, MessageSquare, Globe, Send } from "lucide-react";

function Contact({ setView }) {
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");
    // Simulate API call
    setTimeout(() => setStatus("sent"), 1500);
  };

  return (
    <div className="w-full animate-in fade-in slide-in-from-bottom-6 duration-700">
      {/* Header Section */}
      <section className="mb-12 text-center">
        <h2
          className="text-4xl md:text-6xl font-black tracking-tighter mb-4"
          style={{ color: "var(--nav-text-main)" }}
        >
          Get in{" "}
          <span
            className="bg-clip-text text-transparent bg-gradient-to-r"
            style={{
              backgroundImage: `linear-gradient(to right, var(--nav-accent), #818cf8)`,
            }}
          >
            Touch.
          </span>
        </h2>
        <p
          className="max-w-xl mx-auto text-lg opacity-70"
          style={{ color: "var(--nav-text-muted)" }}
        >
          Have a question or need technical assistance? Our team is standing by
          to help you optimize your console.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
        {/* Contact Info Cards */}
        <div className="lg:col-span-1 flex flex-col gap-4">
          {[
            {
              icon: <Mail size={20} />,
              title: "Email Support",
              detail: "support@pconsole.io",
            },
            {
              icon: <MessageSquare size={20} />,
              title: "Live Chat",
              detail: "Available 24/7",
            },
            {
              icon: <Globe size={20} />,
              title: "Global Office",
              detail: "Remote / Distributed",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl border transition-all hover:scale-[1.02]"
              style={{
                backgroundColor: "var(--nav-surface)",
                borderColor: "var(--nav-border)",
              }}
            >
              <div className="mb-3" style={{ color: "var(--nav-accent)" }}>
                {item.icon}
              </div>
              <h4 className="font-bold text-sm uppercase tracking-widest opacity-60 mb-1">
                {item.title}
              </h4>
              <p
                className="font-semibold"
                style={{ color: "var(--nav-text-main)" }}
              >
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Main Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-2 p-8 rounded-3xl border shadow-xl flex flex-col gap-6"
          style={{
            backgroundColor: "var(--nav-surface)",
            borderColor: "var(--nav-border)",
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold uppercase tracking-widest opacity-60">
                Full Name
              </label>
              <input
                type="text"
                placeholder="John Doe"
                required
                className="bg-transparent border rounded-xl px-4 py-3 outline-none focus:ring-2 transition-all"
                style={{
                  borderColor: "var(--nav-border)",
                  color: "var(--nav-text-main)",
                  "--tw-ring-color": "var(--nav-accent)",
                }}
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold uppercase tracking-widest opacity-60">
                Subject
              </label>
              <input
                type="text"
                placeholder="General Inquiry"
                required
                className="bg-transparent border rounded-xl px-4 py-3 outline-none focus:ring-2 transition-all"
                style={{
                  borderColor: "var(--nav-border)",
                  color: "var(--nav-text-main)",
                  "--tw-ring-color": "var(--nav-accent)",
                }}
              />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-bold uppercase tracking-widest opacity-60">
              Message
            </label>
            <textarea
              rows="4"
              placeholder="How can we help you?"
              required
              className="bg-transparent border rounded-xl px-4 py-3 outline-none focus:ring-2 transition-all resize-none"
              style={{
                borderColor: "var(--nav-border)",
                color: "var(--nav-text-main)",
                "--tw-ring-color": "var(--nav-accent)",
              }}
            />
          </div>
          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-95 shadow-lg disabled:opacity-50 cursor-pointer"
            style={{
              backgroundImage: `linear-gradient(to right, var(--nav-accent), #818cf8)`,
              color: "var(--nav-text-inverted)",
            }}
          >
            {status === "sent" ? (
              "Message Sent!"
            ) : status === "sending" ? (
              "Dispatching..."
            ) : (
              <>
                Send Message <Send size={18} />
              </>
            )}
          </button>
        </form>
      </div>

      {/* Back Button */}
      <div className="text-center">
        <button
          onClick={() => setView("hero")}
          className="text-sm font-bold opacity-50 hover:opacity-100 transition-all cursor-pointer hover:text-[var(--nav-accent)]"
        >
          ← Back to Home
        </button>
      </div>
    </div>
  );
}

export default Contact;
