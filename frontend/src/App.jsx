import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import LoginForm from "./pages/Auth/login";
import SignupForm from "./pages/Auth/Signup";
import Home from "./pages/home";
import About from "./pages/About";
import { Contact } from "lucide-react";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <Routes>
          <Route path="/login" element={<LoginForm />} />
          <Route path="/signup" element={<SignupForm />} />
          <Route path="/home" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/*" element={<Home />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
