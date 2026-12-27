# Rido Go
Rido Go is a responsive ride-booking interface for comparing bike taxis and cabs, choosing a route, tracking a captain, and reviewing completed trips.
Built with React, TypeScript, Vite, Tailwind CSS, and Lucide icons, it provides an interactive mobile-first experience with a desktop split-view layout.
> Rido Go is currently a front-end prototype. Ride availability, fares, tracking, payments, calls, messages, and trip history are simulated locally and do not connect to a live transportation or payment service.
## Features
- Choose pickup and drop locations from a preset Bengaluru route list
- Swap routes and calculate distance and estimated travel duration
- Filter rides between bike taxis and cars
- Compare fares, estimated arrival times, seating, and ride details
- Apply promo codes and select UPI, cash, or wallet payment
- Follow a simulated captain-matching and live-tracking flow
- Share trip details, cancel a ride, and open safety or support dialogs
- View a trip receipt and save ratings in recent-trip history
- Persist completed trips in browser local storage
- Use the same interface across mobile and desktop layouts
## Tech Stack
- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- Lucide React
- Express and `@google/genai` dependencies (prepared for future integrations)
## Getting Started
### Prerequisites
- Node.js 20.19+ or 22.12+
- npm
### Installation
```bash
git clone https://github.com/Satyampatel802212/Rido-go.git
cd Rido-go
npm install
```
### Run Locally
```bash
npm run dev
```
The development server runs on `http://localhost:3000`.
### Available Commands
```bash
npm run dev     # Start the Vite development server
npm run build   # Create a production build in dist/
npm run preview # Preview the production build locally
npm run lint    # Run TypeScript type-checking
```
## Environment Variables
The included `.env.example` is retained for AI Studio and Gemini integration:
```bash
cp .env.example .env
```
Set `GEMINI_API_KEY` only if you add Gemini-powered features. Set `APP_URL` when using self-referential service endpoints or callbacks.
The current booking prototype does not require either variable.
## How It Works
Rido Go keeps the demo state in React and stores completed trip history in `localStorage`.
The main user flow is:
1. Select a pickup location and destination.
2. Choose a bike or cab option.
3. Apply a promo and select a payment method.
4. Confirm the ride and watch the captain-matching state.
5. Transition through live-trip phases and open the receipt.
6. Rate the ride and save it to recent trip history.
## Project Structure
```text
src/
  App.tsx                 # Application state and screen composition
  assets/images/          # Route and captain artwork
  components/             # Booking, tracking, map, receipt, and modal UI
  data/rides.ts           # Ride options, locations, fares, and trip storage
  index.css               # Global and Tailwind styles
  main.tsx                # React entry point
design/                   # Original HTML design references
public/                   # Public static assets
```
## Production Build
```bash
npm run build
npm run preview
```
The built application is generated in `dist/`.
## Contributing
1. Fork the repository.
2. Create a feature branch:
   ```bash
   git checkout -b feature/your-feature
   ```
3. Make your changes and run:
   ```bash
   npm run lint
   npm run build
   ```
4. Commit and open a pull request.
