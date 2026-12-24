# GoalScope Pro 2.0

Professional football match-analysis dashboard with Poisson goal model, form/standings strength, home/away splits where data is available, BTTS and totals probabilities, scoreline matrix, and explainable AI-style match report.

## Run
- Node.js 18+
- `npm install`
- Copy `.env.example` to `.env`; add a read-only `VITE_FOOTBALL_DATA_TOKEN` from https://www.football-data.org/
- `npm run dev`; production: `npm run build`

## Data coverage: honest limits
The app includes a multi-competition selector (Premier League, La Liga, Bundesliga, Serie A, Ligue 1, Champions League). “All leagues” is not a single free API entitlement: actual coverage depends on the provider's subscription and competition rights. Add more provider-supported competition codes in `src/main.jsx` `COMPETITIONS`. If a competition is not included in the free plan, the app reports the API error and falls back to sample data, clearly marked DEMO.

## Model
- Expected goals (lambda) are estimated from league scoring baseline, each team's goals-for/goals-against per match and table strength, with home advantage.
- Independent Poisson goal distributions produce 1X2, BTTS, Over/Under, and scoreline probabilities.
- Team form is incorporated as a small adjustment only when API form is available.
- Probabilities are normalized. Model is a transparent heuristic, not a trained/calibrated betting model.
- Missing lineups, injuries, xG, referee, weather, odds, and reliable multi-season samples are not fabricated. Confidence is reduced when coverage is incomplete.

## AI analysis
The app creates an explainable, rules-based narrative from model outputs. For real LLM-generated analysis, configure `VITE_AI_ENDPOINT` to your own secure backend endpoint. Keep provider API keys on the server, never in browser `.env` variables. If no endpoint is configured, the local explainable report works offline.

## Deploy
Included GitHub Actions workflow deploys the static Vite build to GitHub Pages. Repo → Settings → Pages → Source: GitHub Actions.
**Security:** GitHub Pages cannot keep `VITE_FOOTBALL_DATA_TOKEN` secret. For production, route API requests through a serverless backend (Cloudflare Worker, Vercel Function, Netlify Function) and set secrets there. Free API plan rate/competition limits still apply.
