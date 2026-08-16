# TripMate AI

TripMate AI is a web-based travel planning app. Tell it where you're going, your dates, budget, and interests, and it uses Google Gemini to generate a personalized day-by-day itinerary — with optional flight search via SerpAPI and a follow-up chat assistant that knows the details of your trip.

## Project info

**URL**: https://lovable.dev/projects/40cee917-e05a-4a2b-afde-113ff710ac5b

## Tech stack

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS
- Google Generative AI (Gemini)

## Getting started

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd tripmate-AI

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

The app runs at `http://localhost:8080`.

## API keys

TripMate AI needs a Google Gemini API key to generate itineraries, and optionally a SerpAPI key for real flight search. Create a `.env` file with `VITE_GEMINI_API_KEY` and `VITE_SERPAPI_API_KEY`.

Without a SerpAPI key, flight search falls back to mock data.

## Free trial limit

Each browser gets a shared 4-request trial (itinerary generation + chat messages combined) before the app blocks further requests — see `src/lib/trial.ts`. There is no per-user API key entry in the app; everyone uses the key configured in `.env`. To test the "trials used up" behavior locally without burning through all 4, set `VITE_TRIAL_LIMIT=1` in `.env`.

## How can I edit this code?

There are several ways of editing this application.

**Use Lovable**

This project also syncs bidirectionally with [Lovable](https://lovable.dev/projects/40cee917-e05a-4a2b-afde-113ff710ac5b) — changes made there are committed automatically to this repo, and changes pushed here are reflected in Lovable.

**Use your preferred IDE**

Clone this repo, install dependencies, and start hacking as described above. Pushed changes are reflected in Lovable automatically.

This repo also includes a `CLAUDE.md` with guidance for [Claude Code](https://claude.com/claude-code). Any local Claude Code project config under `.claude/` is personal to your machine and is gitignored, not committed.

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/40cee917-e05a-4a2b-afde-113ff710ac5b) and click on Share -> Publish.

## I want to use a custom domain - is that possible?

We don't support custom domains (yet). If you want to deploy your project under your own domain then we recommend using Netlify. Visit our docs for more details: [Custom domains](https://docs.lovable.dev/tips-tricks/custom-domain/)
