import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Calculator from "./pages/Calculator";
import Records from "./pages/Records";
import Contact from "./pages/Contact";
import "./App.css";

function App() {
  const [theme, setTheme] = useState(
    localStorage.getItem("healthBmiTheme") || "light"
  );

  const [accent, setAccent] = useState(
    localStorage.getItem("healthBmiAccent") || "teal"
  );

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
    document.body.setAttribute("data-accent", accent);

    localStorage.setItem("healthBmiTheme", theme);
    localStorage.setItem("healthBmiAccent", accent);
  }, [theme, accent]);

  return (
    <BrowserRouter>
      <Navbar />

      <div className="theme-customizer theme-top">
        <span>Appearance</span>

        <button
          className={theme === "light" ? "theme-active" : ""}
          onClick={() => setTheme("light")}
        >
          Light
        </button>

        <button
          className={theme === "dark" ? "theme-active" : ""}
          onClick={() => setTheme("dark")}
        >
          Dark
        </button>

        <select
          value={accent}
          onChange={(event) => setAccent(event.target.value)}
          aria-label="Choose accent color"
        >
          <option value="teal">Teal</option>
          <option value="blue">Blue</option>
          <option value="purple">Purple</option>
          <option value="green">Green</option>
          <option value="orange">Orange</option>
        </select>
      </div>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/calculator" element={<Calculator />} />
          <Route path="/records" element={<Records />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;