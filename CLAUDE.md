# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

TripMate AI is a web-based travel planning application that uses Google Gemini AI to generate personalized travel itineraries. Users input their travel preferences (source, destination, dates, budget, interests) and receive AI-generated trip plans with optional flight search integration via SerpAPI.

## Development Commands

```bash
npm run dev      # Start dev server on localhost:8080
npm run build    # Production build
npm run lint     # Run ESLint
npm run preview  # Preview production build
```

## Architecture

### Tech Stack
- **Framework**: React 18 + TypeScript + Vite (SWC compiler)
- **UI**: shadcn-ui components (Radix UI primitives) + Tailwind CSS
- **AI**: Google Generative AI (Gemini 2.5 Flash Lite model)
- **Routing**: React Router DOM

### Core Application Flow
1. `src/pages/Index.tsx` - Main page orchestrating form → API call → itinerary display
2. `src/components/TravelForm.tsx` - Collects user travel preferences
3. `src/lib/gemini.ts` - Core AI logic: `generateTravelPlan()` calls Gemini API, `fetchFlights()` queries SerpAPI
4. `src/components/TravelItinerary.tsx` - Renders markdown itinerary + flight table + Chat component
5. `src/components/Chat.tsx` - Follow-up Q&A about generated itinerary using Gemini

### API Key Management
API keys are configured only via environment variables (`src/lib/apiKeys.ts`):
- `VITE_GEMINI_API_KEY` - Google Generative AI
- `VITE_SERPAPI_API_KEY` - Flight search (uses CORS proxy, has mock fallback)

There is no per-user key entry in the app. Instead, every browser gets a shared free-trial cap (default 4 requests, covering both itinerary generation and chat messages) tracked client-side in `localStorage` via `src/lib/trial.ts`. Override the cap locally with `VITE_TRIAL_LIMIT` in `.env`. Once the cap is hit, requests are blocked with a toast; there is no way to raise it from the UI.

### UI Components
The `src/components/ui/` directory contains shadcn-ui components configured via `components.json`. These are pre-built, customizable components using Radix UI primitives.

## Lovable Integration

This project syncs bidirectionally with Lovable (lovable.dev). Changes can be made locally or via the Lovable platform. Commits from Lovable appear with the "lovable" user.
