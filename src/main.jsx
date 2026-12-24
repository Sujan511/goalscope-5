
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function poisson(lambda, goals) {
  let p = Math.exp(-lambda);
  for (let i = 1; i <= goals; i++) {
    p *= lambda / i;
  }
  return p;
}

function predict() {
  let h = 0, d = 0, a = 0;
  let over25 = 0;
  let total = 0;

  for (let i = 0; i <= 10; i++) {
    for (let j = 0; j <= 10; j++) {
      const p = poisson(1.45, i) * poisson(1.15, j);
      total += p;

      if (i > j) h += p;
      else if (i === j) d += p;
      else a += p;

      if (i + j > 2) over25 += p;
    }
  }

  return {
    h: h / total * 100,
    d: d / total * 100,
    a: a / total * 100,
    over25: over25 / total * 100
  };
}

function App() {
  const [home, setHome] = useState("Manchester City");
  const [away, setAway] = useState("Arsenal");
  const [league, setLeague] = useState("Premier League");
  const [result, setResult] = useState(null);
  const [showMenu, setShowMenu] = useState(true);

  function analyse() {
    if (!home.trim() || !away.trim()) return;
    if (home.trim().toLowerCase() === away.trim().toLowerCase()) {
      alert("Please select two different teams.");
      return;
    }
    setResult(predict());
  }

  return (
    <main className="app">
      <header className="topbar">
        <div className="brand">
          <span className="logo">⚽</span>
          <div>
            <h1>GoalScope <span>PRO</span></h1>
            <small>INTELLIGENT FOOTBALL ANALYTICS</small>
          </div>
        </div>
        <button className="close-btn" onClick={() => setShowMenu(!showMenu)}>
          {showMenu ? "✕" : "☰"}
        </button>
      </header>

      {showMenu && (
        <nav className="nav">
          <a href="#dashboard">Dashboard</a>
          <a href="#predictor">Predictor</a>
          <a href="#reports">Reports</a>
        </nav>
      )}

      <section className="hero" id="dashboard">
        <div>
          <span className="tag">● SYSTEM ONLINE</span>
          <h2>Football Intelligence<br />Dashboard</h2>
          <p>Advanced match probability and statistical analysis.</p>
        </div>
        <div className="hero-icon">🏆</div>
      </section>

      <section className="stats">
        <div className="stat-card">
          <span>Coverage</span>
          <strong>Global</strong>
          <small>League selection</small>
        </div>
        <div className="stat-card">
          <span>Model</span>
          <strong>Poisson</strong>
          <small>Statistical engine</small>
        </div>
      </section>

      <section className="panel" id="predictor">
        <div className="section-title">
          <div>
            <span className="tag">MATCH CENTER</span>
            <h2>Match Predictor</h2>
          </div>
          <span className="live">● READY</span>
        </div>

        <label>League</label>
        <select value={league} onChange={e => setLeague(e.target.value)}>
          <option>Premier League</option>
          <option>La Liga</option>
          <option>Serie A</option>
          <option>Bundesliga</option>
          <option>Ligue 1</option>
          <option>Champions League</option>
          <option>Other League</option>
        </select>

        <div className="teams">
          <div>
            <label>HOME TEAM</label>
            <input value={home} onChange={e => setHome(e.target.value)} />
          </div>
          <div>
            <label>AWAY TEAM</label>
            <input value={away} onChange={e => setAway(e.target.value)} />
          </div>
        </div>

        <button className="analyse-btn" onClick={analyse}>
          ⚡ ANALYSE MATCH
        </button>
      </section>

      {result && (
        <section className="panel results" id="reports">
          <span className="tag">ANALYSIS REPORT</span>
          <h2>{home} vs {away}</h2>
          <p className="league-name">{league}</p>

          <h3>1X2 Probability</h3>

          <div className="prob">
            <div><span>Home Win</span><strong>{result.h.toFixed(1)}%</strong></div>
            <div className="bar"><i style={{width: result.h + "%"}} /></div>
          </div>

          <div className="prob">
            <div><span>Draw</span><strong>{result.d.toFixed(1)}%</strong></div>
            <div className="bar"><i style={{width: result.d + "%"}} /></div>
          </div>

          <div className="prob">
            <div><span>Away Win</span><strong>{result.a.toFixed(1)}%</strong></div>
            <div className="bar"><i style={{width: result.a + "%"}} /></div>
          </div>

          <div className="extra">
            <span>Over 2.5 Goals</span>
            <strong>{result.over25.toFixed(1)}%</strong>
          </div>

          <p className="note">
            Demo statistical model. Team-specific and live match data are not connected.
            Probabilities are estimates, not guarantees.
          </p>
        </section>
      )}

      <footer>
        <strong>GoalScope PRO</strong>
        <p>Football Analytics Platform · Statistical Demo</p>
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
