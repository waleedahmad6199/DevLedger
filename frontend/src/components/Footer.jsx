import React from "react";
import { Github, Twitter, Linkedin, Mail } from "lucide-react"; // Install lucide-react

function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Product: ["Features", "Console API", "Hardware", "Security"],
    Company: ["About Us", "Careers", "Blog", "Contact"],
    Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
  };

  return (
    <footer
      className="w-full border-t transition-colors duration-500 py-12 px-6 md:px-12 mt-auto"
      style={{
        backgroundColor: "var(--nav-bg-solid)",
        borderColor: "var(--nav-border)",
      }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 md:gap-8">
        {/* Brand Column - Styled to match your image */}
        <div className="flex flex-col gap-5">
          <div className="flex flex-col leading-none">
            <span
              className="text-2xl font-black tracking-tighter"
              style={{ color: "var(--nav-text-main)" }}
            >
              PERSONAL
            </span>
            <span
              className="text-[11px] uppercase tracking-[0.4em] font-bold"
              style={{ color: "var(--nav-accent)" }}
            >
              CONSOLE
            </span>
          </div>
          <p
            className="text-sm leading-relaxed max-w-xs"
            style={{ color: "var(--nav-text-muted)" }}
          >
            The ultimate workstation for modern developers. Built for speed,
            themed for style.
          </p>

          {/* Real Icons with Hover Effects */}
          <div className="flex gap-3">
            {[
              { icon: <Github size={18} />, href: "#" },
              { icon: <Twitter size={18} />, href: "#" },
              { icon: <Linkedin size={18} />, href: "#" },
              { icon: <Mail size={18} />, href: "#" },
            ].map((social, i) => (
              <a
                key={i}
                href={social.href}
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-all hover:scale-110 active:scale-95 shadow-sm"
                style={{
                  backgroundColor: "var(--nav-surface)",
                  color: "var(--nav-text-main)",
                }}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Dynamic Link Columns */}
        {Object.entries(footerLinks).map(([title, links]) => (
          <div key={title} className="flex flex-col gap-5">
            <h4
              className="font-bold text-xs uppercase tracking-[0.2em] opacity-60"
              style={{ color: "var(--nav-text-main)" }}
            >
              {title}
            </h4>
            <ul className="flex flex-col gap-3">
              {links.map((link) => (
                <li key={link}>
                  <a
                    href={`#${link}`}
                    className="text-sm transition-all duration-300 hover:translate-x-1 inline-block"
                    style={{ color: "var(--nav-text-muted)" }}
                  >
                    <span className="hover:text-[var(--nav-accent)]">
                      {link}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom Bar */}
      <div
        className="max-w-7xl mx-auto mt-12 pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-6 text-[11px] font-bold uppercase tracking-widest"
        style={{
          borderColor: "var(--nav-border)",
          color: "var(--nav-text-muted)",
        }}
      >
        <p>© {currentYear} Personal Console Inc.</p>
        <div className="flex gap-8">
          <span className="cursor-pointer hover:text-[var(--nav-accent)] transition-colors">
            Status
          </span>
          <span className="cursor-pointer hover:text-[var(--nav-accent)] transition-colors">
            Support
          </span>
          <span className="cursor-pointer hover:text-[var(--nav-accent)] transition-colors">
            Newsletter
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
