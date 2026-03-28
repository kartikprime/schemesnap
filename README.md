# SchemeSnap

SchemeSnap helps users discover Central and State government welfare schemes that match their profile, with AI-powered eligibility analysis and a polished comparison experience.

## Developers

1. **Kartik Yadav**
2. **Divyam Kumar**
3. **Hemraj**

---

## Features

### 1. AI-Powered Eligibility Engine

- **Profile-based matching:** Uses an AI engine to analyze your profile (age, location, occupation, income, and related fields) and match it against a large database of Central and State government schemes.
- **Real-time analysis:** Surfaces relevant welfare programs as soon as you complete your profile.

### 2. Interactive onboarding (profile form)

- **Multi-step guidance:** A step-by-step form that collects essential data without overwhelming the user.
- **Progress tracking:** Visual indicators show progress through the eligibility check.

### 3. Smart eligibility dashboard

- **Scheme numbering:** Each recommended scheme is numbered (e.g. #1, #2) for easy reference and comparison selection.
- **Dynamic grid:** Responsive layout with clear cards for all matched schemes.
- **Profile summary:** Persistent view of criteria used for matching (e.g. location, age, occupation).

### 4. Advanced scheme cards

- **Match percentage:** Shows how well you fit the scheme’s criteria from AI analysis.
- **Benefit highlights:** Financial or social benefits listed clearly.
- **Direct application:** “Apply now” actions linking to official government portals where applicable.

### 5. Dual-scheme comparison window

- **Side-by-side analysis:** A dedicated comparison view for exactly two schemes.
- **Feature mapping:** Benefits, eligibility, and documentation in a tabular layout to support decisions.

### 6. Floating comparison bar

- **Quick selection:** Bottom bar to enter scheme numbers (e.g. `1, 3`) to open comparison.
- **Selection management:** Visual indication of schemes currently selected for comparison.

### 7. AI chat assistant

- **SchemeSnap AI:** Floating assistant for questions about schemes.
- **Context awareness:** Uses profile context where appropriate for personalized guidance.
- **Responsive UI:** Smooth interactions and typing-style feedback.

### 8. Information verification hub

- **Official sources:** Data aligned with verified portals such as [India.gov.in](https://www.india.gov.in/), [MyScheme](https://www.myscheme.gov.in/), and [DBT Bharat](https://dbtbharat.gov.in/).
- **Trust indicators:** “Verified” or similar badges where official sourcing is confirmed.

### 9. Premium UI/UX

- **Motion:** Entrance and hover effects (e.g. with Motion / Framer Motion) for a modern feel.
- **Scroll-to-top:** Quick return to the top on long scheme lists.
- **Responsive design:** Usable on phones and desktops.
- **Sticky header:** Profile and navigation stay reachable while scrolling.

---

## Using Grok (xAI) instead of Gemini

There is **no unlimited “free forever”** Grok API. **xAI** offers **hosted API access** with **account credits** (promotions change over time—check the [xAI Console](https://console.x.ai/) and [Pricing](https://docs.x.ai/docs/models) for the latest). Typical path:

1. **Create an xAI account**  
   Sign up at [accounts.x.ai](https://accounts.x.ai/) (or the sign-up link shown on [x.ai](https://x.ai/)).

2. **Open the API console**  
   Go to [console.x.ai](https://console.x.ai/) → **API keys** (or **Team** → **API keys**, depending on UI).

3. **Create a key**  
   Generate a new API key, copy it once, and store it securely (password manager or secrets store—not in git).

4. **Set the environment variable** (example name used widely in docs):

   ```bash
   # Windows PowerShell
   $env:XAI_API_KEY = "xai-..."

   # Or in a .env file (do not commit .env)
   XAI_API_KEY=xai-...
   ```

5. **Call the API**  
   xAI exposes an **OpenAI-compatible** HTTP API. Base URL is typically:

   - `https://api.x.ai/v1`

   Use the **Chat Completions** endpoint (e.g. `POST /v1/chat/completions`) or newer **Responses** API as documented in [xAI API reference](https://docs.x.ai/docs/api-reference).

6. **In code (Node.js with OpenAI SDK)**  
   Point the client at xAI:

   ```javascript
   import OpenAI from "openai";

   const client = new OpenAI({
     apiKey: process.env.XAI_API_KEY,
     baseURL: "https://api.x.ai/v1",
   });

   const completion = await client.chat.completions.create({
     model: "grok-3-mini", // or another model name from xAI docs
     messages: [{ role: "user", content: "Hello" }],
   });
   ```

   Model IDs and pricing change—always confirm in [xAI documentation](https://docs.x.ai/).

7. **Migrating from Gemini**  
   - Replace Google AI / `@google/generative-ai` calls with HTTP calls or the OpenAI SDK + `baseURL` above.  
   - Map your **prompts and JSON schemas** to the chat format xAI expects.  
   - Re-test **safety**, **latency**, and **cost**; Grok is not a drop-in for every Gemini feature (e.g. some multimodal or tool formats may differ).

**Security:** Never commit API keys. Use `.env` locally and your host’s secret store in production. See `.env.example` in this repo for variable names only.

---

## Run locally (full stack)

1. Copy `.env.example` to `.env` in the **project root** and set `XAI_API_KEY` (from [xAI Console](https://console.x.ai/)). Without a key, matching uses a built-in heuristic; chat shows a setup message.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start **backend** and **frontend** together:

   ```bash
   npm run dev
   ```

   - API: `http://localhost:3001` (health: `GET /api/health`)
   - Web app: `http://localhost:5173` — marketing home at `/`, eligibility flow at `/scan`, categories at `/categories`

   Or run separately: `npm run dev -w backend` and `npm run dev -w frontend` in two terminals.

4. **Production build:** `npm run build` — outputs `backend/dist` and `frontend/dist`. Serve the frontend static files behind any static host; run the Node API with `node backend/dist/index.js` from the `backend` folder (with `src/data` copied to `dist/data` via the build script).

5. **Deploy to GitHub + Vercel (+ API host):** see **[DEPLOY.md](./DEPLOY.md)**. Production sites must set **`VITE_API_URL`** to your API’s public URL (no trailing slash).

---

## License

Specify your license when you publish the project.
