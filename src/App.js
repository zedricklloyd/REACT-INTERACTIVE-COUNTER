import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");

  const increase = () => setCount(count + 1);
  const decrease = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div className="container">
      <div>
        {/* COUNTER CARD */}
        <div className="card">
          <h1>COUNTER</h1>

          <div className="count">{count}</div>

          <div className="buttons">
            <button onClick={decrease}>Decrease</button>
            <button onClick={reset}>Reset</button>
            <button onClick={increase}>Increase</button>
          </div>

          {count >= 5 && (
            <div className="goal">Goal Reached!</div>
          )}
        </div>

        {/* MESSAGE CARD */}
        <div className="card" style={{ marginTop: "25px" }}>
          <h1>MESSAGE</h1>

          <input
            type="text"
            placeholder="Type something..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <div className="message">
            {message || "Your message will appear here..."}
          </div>
        </div>
      </div>
    </div>
  );
}