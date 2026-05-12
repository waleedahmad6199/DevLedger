import { useState } from "react";
import { User, Mail, Lock, Rocket } from "lucide-react";

function SignupForm({ setView }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch("http://localhost:8080/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    })
      .then((response) => {
        if (!response.ok) throw new Error("Signup failed");
        return response.json();
      })
      .then((data) => {
        console.log("User created:", data);
        setView("login"); // Auto-switch to login on success
      })
      .catch((err) => console.error(err));
  };

  return (
    <div className="w-full max-w-md mx-auto p-1">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-5 p-8 rounded-3xl border shadow-2xl backdrop-blur-md transition-all duration-500"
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
            Join the Console
          </h2>
          <p
            className="text-sm opacity-70"
            style={{ color: "var(--nav-text-muted)" }}
          >
            Start your journey with a professional workspace.
          </p>
        </div>

        {[
          {
            label: "Full Name",
            icon: <User size={18} />,
            val: name,
            set: setName,
            type: "text",
            ph: "John Doe",
          },
          {
            label: "Email",
            icon: <Mail size={18} />,
            val: email,
            set: setEmail,
            type: "email",
            ph: "john@example.com",
          },
          {
            label: "Password",
            icon: <Lock size={18} />,
            val: password,
            set: setPassword,
            type: "password",
            ph: "••••••••",
          },
        ].map((field) => (
          <div key={field.label} className="flex flex-col gap-1.5">
            <label
              className="text-[10px] font-bold uppercase tracking-widest opacity-60"
              style={{ color: "var(--nav-text-main)" }}
            >
              {field.label}
            </label>
            <div className="relative group">
              <span
                className="absolute left-3 top-1/2 -translate-y-1/2 opacity-40 group-focus-within:opacity-100 transition-opacity"
                style={{ color: "var(--nav-accent)" }}
              >
                {field.icon}
              </span>
              <input
                type={field.type}
                placeholder={field.ph}
                value={field.val}
                onChange={(e) => field.set(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border bg-transparent outline-none transition-all focus:ring-2"
                style={{
                  borderColor: "var(--nav-border)",
                  color: "var(--nav-text-main)",
                  "--tw-ring-color": "var(--nav-accent)",
                }}
              />
            </div>
          </div>
        ))}

        <button
          type="submit"
          className="w-full py-4 mt-2 rounded-xl font-bold flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-95 shadow-lg cursor-pointer"
          style={{
            backgroundColor: "var(--nav-accent)",
            color: "var(--nav-text-inverted)",
          }}
        >
          Create Account <Rocket size={18} />
        </button>

        <p
          className="text-center text-sm"
          style={{ color: "var(--nav-text-muted)" }}
        >
          Already part of the crew?{" "}
          <button
            type="button"
            onClick={() => setView("login")}
            className="font-bold hover:underline cursor-pointer"
            style={{ color: "var(--nav-accent)" }}
          >
            Login here
          </button>
        </p>
      </form>
    </div>
  );
}

export default SignupForm;
