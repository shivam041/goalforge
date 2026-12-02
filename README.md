# GoalForge

Dark, terminal-style life dashboard. SvelteKit app with a neon-green accent on a black background: dashboard, goals, goal workspace, timeline, and insights.

This repository is the UI. Screens use local sample data. Auth, Turso, and the Oracle deploy scripts are not in this tree yet.

## Stack

- SvelteKit 3 and Svelte 5
- TypeScript
- Tailwind CSS 3.3
- Vite 8
- Node.js 20 or newer

## Run it on a Mac

```bash
git clone https://github.com/shivam041/goalforge.git
cd goalforge
npm install
npm run dev
```

Open http://localhost:5173.

```bash
npm run check   # typecheck
npm run build   # production build
npm run preview # serve the production build
```

## Pages

| Path | What it is |
|---|---|
| `/` | Dashboard, life-balance chart, active goals |
| `/goals` | Searchable goal list |
| `/goals/[id]` | Goal workspace, milestones, progress |
| `/timeline` | Past, present, and future |
| `/insights` | Trends and predictions |

## Oracle

`fleet-oci` (`150.136.112.80`, private `10.0.0.170`) is already on Tailscale. Its disk was 99.8% full, so do not clone onto that machine until several gigabytes are free.

```bash
ssh ubuntu@fleet-oci
git clone https://github.com/shivam041/goalforge.git /opt/goalforge
cd /opt/goalforge
npm install
npm run build
```

The second Oracle VM (`129.213.135.151`) was not on the tailnet yet.
