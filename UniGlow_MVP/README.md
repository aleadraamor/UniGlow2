# UniGlow MVP (SolidJS + Vite)

Exclusive, boujee D2C experience for college students. Lavender aesthetic, modern font, and a clean MVP flow.

## Tech
- SolidJS + Vite (SPA)
- Deployed on Vercel
- Wrapped in Xcode for iOS beta later

## Getting Started
```bash
npm install
npm run dev
npm run build
npm run preview
```

## Project Structure
- src/routes/Home.tsx: Welcome screen, animation placeholder, client/provider CTAs
- src/routes/SignIn.tsx: Basic sign-in form (MVP)
- src/routes/SchoolInfo.tsx: ".edu" onboarding form
- src/routes/Tutorial.tsx: Client vs Provider walkthrough
- src/styles.css: Lavender theme + Poppins font

## Deploy to Vercel
- Connect this repo in Vercel
- Framework preset: Vite
- Build command: vite build
- Output dir: dist
- SPA routing is enabled via vercel.json rewrites

## Notes
- Payments: evaluate Stripe during next phase
- Provider vs Client flows can be expanded with auth and APIs later
- iOS: After MVP testing, wrap the Vite build with a WKWebView in Xcode
