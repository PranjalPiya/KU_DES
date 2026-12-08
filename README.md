# SMEC Conference Website

A beginner-friendly Next.js homepage for the International Conference on Sustaining Mountain Ecosystems Amid Climate Change.

## Tech stack

- Next.js (React) and TypeScript
- Plain CSS for styling (kept simple and easy to edit)
- Lucide React for icons
- No backend or database connected yet

## Run locally

1. Install Node.js (version 20 or newer).
2. Open this project folder in a terminal.
3. Install packages:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open http://localhost:3000 in your browser.

## Build for production

```bash
npm run build
npm start
```

## Project folders

```text
src/
├── app/          # Next.js pages and global styles
├── components/   # Reusable sections of the homepage
└── lib/           # Shared values and small helper functions
public/
└── images/        # Put downloaded/local images here
```

## Notes

- The countdown targets 21 March 2027 in Nepal time. The poster provides the date but not an opening time, so the timer counts down to midnight at the start of that date.
- Organiser names are written as text rather than using recreated logos. Replace these with approved official logo files before launch.
- The current registration section is an announcement only. No registration form or database has been connected yet.
- The hero photograph currently loads from Unsplash. For the final website, use a properly licensed, authentic Himalayan photograph approved by the organisers.
