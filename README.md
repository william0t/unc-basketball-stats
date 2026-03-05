# UNC Basketball — After the Duke Win

A dynamic, filterable web app showing how UNC Tar Heels basketball performs
in the game immediately following a win over Duke. Built as a static site
(HTML + CSS + JavaScript) deployable on Netlify.

---

## What it shows

Each "card" in the app represents one UNC win over Duke and displays:

- **Left side** — the Duke game: date, venue, score, and winning margin
- **Right side** — the very next game UNC played: opponent, score, result, and context

The **stats bar** at the top updates live as you apply filters, showing:
- Total Duke wins in view
- Next-game win/loss count
- Next-game win percentage
- Average margins for both the Duke win and the following game

---

## Filters available

| Filter | Options |
|--------|---------|
| Decade | All, 2020s, 2010s, 2000s, 1990s, 1980s |
| Duke Game Location | All, Home, Away, Neutral |
| Next-Game Result | All, Win, Loss |
| Game Type | All, Regular Season, NCAA Tournament, ACC Tournament |

---

## Deploying on Netlify (step-by-step)

1. **Push this repo to GitHub** (if not already done).
2. Go to [netlify.com](https://www.netlify.com) and sign in (or create a free account).
3. Click **"Add new site"** → **"Import an existing project"**.
4. Connect your GitHub account and select this repository.
5. Netlify auto-detects the `netlify.toml` file. Leave all settings as-is and click **"Deploy site"**.
6. Your site will be live in about 30 seconds at a URL like `https://random-name.netlify.app`.
7. You can set a custom domain under **Site settings → Domain management**.

---

## Updating the data

All game data lives in **`js/data.js`**. Each entry follows this shape:

```javascript
{
  id: 1,                    // unique number
  season: "2023-24",        // display label
  seasonYear: 2024,         // numeric year (for sorting)
  decade: "2020s",          // used by decade filter
  dukeGame: {
    date: "Feb 3, 2024",    // display date
    dateISO: "2024-02-03",  // machine-readable date (YYYY-MM-DD)
    location: "Away",       // "Home" | "Away" | "Neutral"
    venue: "Cameron Indoor Stadium, Durham, NC",
    uncScore: 74,
    dukeScore: 66,
    margin: 8,              // uncScore - dukeScore (always positive here)
    gameType: "Regular Season", // "Regular Season" | "NCAA Tournament" | "ACC Tournament"
    notes: "Optional note about the game."
  },
  nextGame: {
    date: "Feb 7, 2024",
    dateISO: "2024-02-07",
    opponent: "Pittsburgh",
    location: "Home",       // "Home" | "Away" | "Neutral"
    uncScore: 85,
    oppScore: 62,
    result: "W",            // "W" | "L"
    margin: 23,             // positive = win, negative = loss
    context: ""             // optional — e.g. "ACC Tournament Quarterfinals"
  }
}
```

To add a new game, copy the block above, fill in the real values, and paste it
into the `GAME_DATA` array in `js/data.js`. Then commit and push — Netlify
redeploys automatically.

---

## Data source

Historical data comes from
[Sports Reference — College Basketball Reference](https://www.sports-reference.com/cbb/schools/north-carolina/men/).
Records before 2010 have been cross-referenced but may contain minor
inaccuracies; always verify against Sports Reference for exact details.
