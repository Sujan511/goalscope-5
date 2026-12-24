import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function poisson(lambda, goals) {
  let p = Math.exp(-lambda);
  for (let i = 1; i <= goals; i++) p *= lambda / i;
  return p;
}

function predict(home, away) {
  let h = 0, d = 0, a = 0;
  for (let i = 0; i <= 6; i++) {
    for (let j = 0; j <= 6; j++) {
      const p = poisson(1.45, i) * poisson(1.15, j);
      if (i > j) h += p;
      else if (i === j) d += p;
      else a += p;
    }
  }
  return { h, d, a };
}

function App() {
  const [home, setHome] = useState("Manchester City");
  const [away, setAway] = useState("Arsenal");
  const [result, setResult] = useState(null);

  function analyse() {
    if (!home.trim() || !away.trim()) return;
    setResult(predict(home, away));
  }

  return (
    <main className="app">
      <header>
        <h1>⚽ GoalScope Pro</h1>
        <p>Professional Football Analysis Dashboard</p>
      </header>

      <section className="panel">
        <h2>Match Predictor</h2>
        <label>Home Team</label>
        <input value={home} onChange={e => setHome(e.target.value)} />
        <label>Away Team</label>
        <input value={away} onChange={e => setAway(e.target.value)} />
        <button onClick={analyse}>Analyse Match</button>
      </section>

      {result && (
        <section className="panel">
          <h2>{home} vs {away}</h2>
          <h3>1X2 Probability</h3>
          <p>Home Win: {(result.h * 100).toFixed(1)}%</p>
          <p>Draw: {(result.d * 100).toFixed(1)}%</p>
          <p>Away Win: {(result.a * 100).toFixed(1)}%</p>
          <p className="note">
            Demo model: প্রকৃত দলের সাম্প্রতিক ডেটা দিয়ে এখনো ক্যালিব্রেট করা হয়নি।
          </p>
        </section>
      )}
      <footer>GoalScope Pro · Probability is not a guarantee.</footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
