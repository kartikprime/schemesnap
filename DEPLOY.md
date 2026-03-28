# Deploy SchemeSnap (GitHub + Vercel + API)

Your app has **two parts**:

1. **Frontend** (React / Vite) — great on **Vercel**.
2. **Backend** (Express + Grok) — **not** a static site; host it on **Render**, **Railway**, **Fly.io**, or similar. Vercel *can* run Node, but a small always-on API is simpler on Render/Railway free tiers.

---

## 1. Push to GitHub

### One-time: install Git

- [Git for Windows](https://git-scm.com/download/win) if you do not have `git` yet.

### In your project folder (PowerShell)

```powershell
cd C:\Users\Kartik\Downloads\SchemaSnap

# Initialize repo (skip if `.git` already exists)
git init

# Track files (`.env` stays ignored — never commit secrets)
git add .
git status
```

Create the repo on GitHub: **github.com → New repository** (e.g. `SchemeSnap`), **no** README if you already have one locally.

```powershell
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/SchemeSnap.git
git commit -m "Initial commit: SchemeSnap full stack"
git push -u origin main
```

Replace `YOUR_USERNAME` and repo name. Use **HTTPS** or **SSH** remote as you prefer.

**Never commit** `.env` — it should stay in `.gitignore`. Teammates copy `.env.example` → `.env` locally.

---

## 2. Deploy the API (example: Render)

1. Sign up at [render.com](https://render.com) and connect GitHub.
2. **New → Web Service** → select this repository.
3. Settings:
   - **Root directory:** `backend`
   - **Runtime:** Node
   - **Build command:** `npm install && npm run build`
   - **Start command:** `npm start`  
     (Ensure `backend/package.json` has `"start": "node dist/index.js"`.)
4. **Environment variables:**
   - `XAI_API_KEY` = your xAI key (from [console.x.ai](https://console.x.ai/))
   - Optional: `XAI_MODEL` = `grok-3-mini`
   - Render sets `PORT` automatically — your app already uses `process.env.PORT`.
5. Deploy and copy the service URL, e.g. `https://schemesnap-api.onrender.com`.

Cold starts on free tier are normal; first request may be slow.

---

## 3. Deploy the frontend on Vercel

1. Sign up at [vercel.com](https://vercel.com) → **Add New → Project** → import the **same** GitHub repo.
2. **Configure:**
   - **Root Directory:** `frontend` (important).
   - Framework Preset: **Vite** (auto-detected).
   - Build: `npm run build`  
   - Output: `dist` (default for Vite).
3. **Environment variables** (Production + Preview if you want):
   - `VITE_API_URL` = your API origin **without** a trailing slash, e.g.  
     `https://schemesnap-api.onrender.com`  
     This makes the browser call your Render API instead of `/api` on Vercel (where there is no Express server).
4. Deploy.

`frontend/vercel.json` enables **client-side routing** (`/scan`, `/dashboard`, etc.) to serve `index.html`.

---

## 4. CORS

The backend uses `cors({ origin: true })`, so your Vercel domain can call the API. If you lock CORS later, add your `https://*.vercel.app` and custom domain to an allowlist.

---

## 5. Checklist

| Step | Done? |
|------|--------|
| `.env` not committed | ✓ (`.gitignore`) |
| API deployed; URL works (`GET /api/health`) | |
| `XAI_API_KEY` set on the API host | |
| Vercel `VITE_API_URL` = API URL (no `/` at end) | |
| Redeploy Vercel after changing env vars | |

---

## 6. Local debugging quick checks

```powershell
# From repo root — both servers
npm run dev
```

- Site: http://localhost:5173  
- API: http://localhost:3001/api/health  

If match/chat fail locally: ensure backend is running and `.env` in **project root** has `XAI_API_KEY` (optional for heuristic-only matching).

---

## 7. Optional: custom domain

- **Vercel:** Project → Settings → Domains.
- **Render:** Custom domain for the web service.

Point DNS as each provider instructs.
