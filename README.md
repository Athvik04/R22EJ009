
# Affordmed Logging Frontend (React + TypeScript + Vite)

A minimal, production-ready frontend to authenticate with the test server and submit logs to your Logging Middleware API.

## ✨ Features
- React + TypeScript + Vite
- Material UI styling (allowed by assignment)
- Token-based auth (stored in localStorage)
- Reusable log form + history table
- Axios client with auth interceptor
- Configurable API base/endpoints via `.env`

## 🚀 Getting Started
```bash
# 1) Install deps
npm install

# 2) Configure API
cp .env.example .env
# (edit values if the base URL or paths differ)

# 3) Run dev server
npm run dev

# 4) Production build
npm run build && npm run preview
```

## 🔑 Authentication
The Login screen posts to:
```
POST {VITE_API_BASE}{VITE_AUTH_ENDPOINT}
Body:
{
  "email": "...",
  "name": "...",
  "rollNo": "...",
  "accessCode": "...",
  "clientID": "...",
  "clientSecret": "..."
}
```
Response must include `access_token`. It will be stored as `localStorage.access_token`.

## 📝 Logging
Logs are sent to:
```
POST {VITE_API_BASE}{VITE_LOG_ENDPOINT}
Body:
{
  "stack": "backend|frontend",
  "level": "debug|info|warn|error|fatal",
  "package": "handler|db|ui|...",
  "message": "text"
}
```

If your actual endpoint differs (e.g., `/logger`), update `.env` or change `src/api/client.ts`.

## 📸 Submission Hints
- Include screenshots of **both mobile and desktop**.
- Show the **request body** and **response** (the history table helps).
- Keep your repo **public** with only your **roll number** as the name, as per instructions.
- Don’t include your real name or “Affordmed” in repo name/README if the rules prohibit it.

---

**Good luck!**
