import { useState } from "react";
import { Mail, Lock, ArrowRight } from "lucide-react";

function LoginForm({ setView }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch("http://localhost:8080/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    })
      .then((response) => response.json())
      .then((data) => {
        data === true ? alert("Login Successful") : alert("Login Failed");
      })
      .catch((error) => console.error("Error:", error));
  };

  return (
    <div className="w-full max-w-md mx-auto p-1">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-6 p-8 rounded-3xl border shadow-2xl backdrop-blur-md transition-all duration-500"
        style={{
          backgroundColor: "var(--nav-surface)",
          borderColor: "var(--nav-border)",
        }}
      >
        <div className="text-center mb-2">
          <h2
            className="text-3xl font-black tracking-tighter"
            style={{ color: "var(--nav-text-main)" }}
          >
            Welcome Back
          </h2>
          <p
            className="text-sm opacity-70"
            style={{ color: "var(--nav-text-muted)" }}
          >
            Enter your credentials to access your console.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <label
            className="text-xs font-bold uppercase tracking-widest opacity-60"
            style={{ color: "var(--nav-text-main)" }}
          >
            Email Address
          </label>
          <div className="relative group">
            <Mail
              className="absolute left-3 top-1/2 -translate-y-1/2 opacity-40 group-focus-within:opacity-100 transition-opacity"
              size={18}
              style={{ color: "var(--nav-accent)" }}
            />
            <input
              type="email"
              placeholder="name@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border bg-transparent outline-none transition-all focus:ring-2"
              style={{
                borderColor: "var(--nav-border)",
                color: "var(--nav-text-main)",
                "--tw-ring-color": "var(--nav-accent)",
              }}
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label
            className="text-xs font-bold uppercase tracking-widest opacity-60"
            style={{ color: "var(--nav-text-main)" }}
          >
            Password
          </label>
          <div className="relative group">
            <Lock
              className="absolute left-3 top-1/2 -translate-y-1/2 opacity-40 group-focus-within:opacity-100 transition-opacity"
              size={18}
              style={{ color: "var(--nav-accent)" }}
            />
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border bg-transparent outline-none transition-all focus:ring-2"
              style={{
                borderColor: "var(--nav-border)",
                color: "var(--nav-text-main)",
                "--tw-ring-color": "var(--nav-accent)",
              }}
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-95 shadow-lg cursor-pointer"
          style={{
            backgroundColor: "var(--nav-accent)",
            color: "var(--nav-text-inverted)",
          }}
        >
          Sign In <ArrowRight size={18} />
        </button>

        <p
          className="text-center text-sm"
          style={{ color: "var(--nav-text-muted)" }}
        >
          Don't have an account?{" "}
          <button
            type="button"
            onClick={() => setView("signup")}
            className="font-bold hover:underline cursor-pointer"
            style={{ color: "var(--nav-accent)" }}
          >
            Create one now
          </button>
        </p>
      </form>
    </div>
  );
}

export default LoginForm;
