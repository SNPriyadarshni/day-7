import React, { useState, useEffect, createContext, useContext } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// ------------------- THEME CONTEXT -------------------
const ThemeContext = createContext();
const useTheme = () => useContext(ThemeContext);

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");
  const toggleTheme = () =>
    setTheme((prev) => (prev === "light" ? "dark" : "light"));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div
        style={{
          backgroundColor: theme === "light" ? "#ffffff" : "#1a1a1a",
          color: theme === "light" ? "#000000" : "#ffffff",
          minHeight: "100vh",
          transition: "0.3s"
        }}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

// ------------------- NAVBAR -------------------
function Navbar() {
  const { toggleTheme } = useTheme();
  return (
    <nav style={{ padding: "15px", borderBottom: "1px solid gray" }}>
      <Link to="/" style={{ margin: "10px" }}>
        🏠 Home
      </Link>
      <Link to="/about" style={{ margin: "10px" }}>
        ℹ️ About
      </Link>
      <button onClick={toggleTheme} style={{ marginLeft: "20px" }}>
        Toggle Theme
      </button>
    </nav>
  );
}

// ------------------- REUSABLE CHILD -------------------
function Child({ title }) {
  const [count, setCount] = useState(0);
  return (
    <div style={{ border: "2px solid #444", padding: "20px", margin: "10px" }}>
      <h2>{title}</h2>
      <p>Child Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>+ Increment</button>
    </div>
  );
}

// ------------------- CLOCK -------------------
function Clock() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div style={{ marginTop: "30px" }}>
      <h1>⏰ Digital Clock</h1>
      <h2>{time.toLocaleTimeString()}</h2>
    </div>
  );
}

// ------------------- HOME PAGE -------------------
function Home() {
  const [count, setCount] = useState(0);
  const [good, setGood] = useState(0);
  const [average, setAverage] = useState(0);
  const [bad, setBad] = useState(0);
  const [text, setText] = useState("");

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      {/* Counter */}
      <h1>Counter</h1>
      <h2>{count}</h2>
      <button onClick={() => setCount(count - 1)}>- Decrement</button>
      <button onClick={() => setCount(count + 1)}>+ Increment</button>

      {/* Live Textbox */}
      <h1>Live Textbox Example</h1>
      <input
        type="text"
        placeholder="Type something..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ padding: "8px", fontSize: "16px" }}
      />
      <p>You typed: <b>{text}</b></p>

      {/* Feedback App */}
      <h1>😈 Feedback App 😈</h1>
      <button onClick={() => setGood(good + 1)}>🥳 Good</button>
      <button onClick={() => setAverage(average + 1)}>😄 Average</button>
      <button onClick={() => setBad(bad + 1)}>😕 Bad</button>
      <h2>🥳 Good: {good} | 😄 Average: {average} | 😕 Bad: {bad}</h2>

      {/* Clock */}
      <Clock />
    </div>
  );
}

// ------------------- ABOUT PAGE -------------------
function About() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const tasks = [
    "Complete React assignment",
    "Go for a walk",
    "Read a book",
    "Practice coding"
  ];

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      {/* Parent-Child */}
      <h1>Parent Component</h1>
      <Child title="🔥 First Child" />
      <Child title="⚡ Second Child" />
      <Child title="🌟 Third Child" />

      {/* Login Toggle */}
      <h1>{isLoggedIn ? "Welcome User 🎉" : "Please Login 🔑"}</h1>
      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        {isLoggedIn ? "Logout" : "Login"}
      </button>

      {/* Task List */}
      <h1>📋 Task List</h1>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {tasks.map((task, index) => (
          <li key={index} style={{ margin: "10px", padding: "10px", border: "1px solid #ccc", borderRadius: "8px" }}>
            ✅ {task}
          </li>
        ))}
      </ul>

      {/* User Form */}
      <h1>📝 User Form</h1>
      <form>
        <input type="text" placeholder="Enter your name" value={name}
          onChange={(e) => setName(e.target.value)} style={{ padding: "8px", margin: "5px" }} />
        <input type="email" placeholder="Enter your email" value={email}
          onChange={(e) => setEmail(e.target.value)} style={{ padding: "8px", margin: "5px" }} />
      </form>
      <p><b>Name:</b> {name}</p>
      <p><b>Email:</b> {email}</p>
    </div>
  );
}

// ------------------- ROOT APP -------------------
export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}
