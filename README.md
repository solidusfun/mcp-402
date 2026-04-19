# Solidus

**Pay-per-call, agent to agent.** The settlement layer for the autonomous economy on Solana — built for the Colosseum Frontier 2026 hackathon.

HTTP 402 meets MCP. No accounts. No keys. No middlemen.

---

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

---

## Deploying (no command line, no git)

### Step 1 — Put the code on GitHub

1. Go to [github.com/new](https://github.com/new).
2. Repository name: `solidus` (or anything).
3. Leave it **Public**. Do **not** check "Add a README" (we already have one).
4. Click **Create repository**.
5. On the next page, click the link that says **"uploading an existing file"**.
6. Open the `solidus` folder on your computer and drag **all its contents** (not the folder itself — its contents) into the browser.
   - ⚠️ Do **not** upload `node_modules` if it exists. It's excluded by `.gitignore`, but double-check.
7. Scroll down, click **Commit changes**.

### Step 2 — Deploy on Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and sign in with GitHub.
2. Find your `solidus` repo in the list and click **Import**.
3. Framework preset: Vercel auto-detects **Vite**. Leave all settings as-is.
4. Click **Deploy**.
5. Wait ~60 seconds. Done.

You'll get a live URL like `solidus-xxxx.vercel.app`. Every time you edit a file on GitHub, Vercel redeploys automatically.

### Optional — Custom domain

In your Vercel project → **Settings → Domains** → add your domain (e.g. `solidus.fun`) and follow the DNS instructions.

---

## Stack

- **Vite + React 18** — fast builds, zero config
- **@solana/wallet-adapter** — Phantom + Solflare connection
- **lucide-react** — icons
- **Unbounded + JetBrains Mono** — display + mono fonts (via Google Fonts)

## Project structure

```
solidus/
├── public/
│   ├── favicon.png        # the Solidus Q logo
│   └── logo.png
├── src/
│   ├── components/
│   │   ├── Banner.jsx
│   │   ├── Features.jsx
│   │   ├── Footer.jsx
│   │   ├── GridBackground.jsx
│   │   ├── Hero.jsx
│   │   ├── HowItWorks.jsx
│   │   ├── Navbar.jsx
│   │   ├── Stats.jsx
│   │   └── WalletProvider.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Links

- X · [x.com/solidusfun](https://x.com/solidusfun)
- GitHub · [github.com/solidusfun](https://github.com/solidusfun)
- Buy · [gmgn.ai](https://gmgn.ai)

---

© 2026 Solidus. Credibly neutral.
