# Holdify — Frontend (Vite + React)

Minimal frontend that consumes the Holdify backend.

Setup:
1. cd holdify-front
2. npm install
3. Create a .env file if you need a custom API base:
   VITE_API_BASE_URL=http://localhost:5000
4. npm run dev

Behavior:
- Click "Connect" to POST /api/connect on the backend.
- While loading you'll see the button state update.
- The dashboard shows selected traits and any earned badges.

TODO:
- Add routing and dashboard page
- Persist wallet/session
- Replace mock calls with real Web3 wallet integration
- Improve styling and accessibility