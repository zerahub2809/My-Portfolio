# Personal portfolio

A responsive Next.js and TypeScript portfolio with a glass interface hero, a GSAP ScrollTrigger football interlude, three project case studies, theme switching and English, French and Spanish translations.

## Run locally

Use Node.js 18.18 or newer and run:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. For a production build, run `npm run build`, then `npm start`. The existing `start.bat` launcher is preserved; it checks Node/npm, finds an available port, starts the development server and opens the local site.

## Edit portfolio content

Edit [`src/config/portfolio.ts`](src/config/portfolio.ts) for your name, role, biography, contact details, social URLs, editable skills and project links/status. Empty email and social URLs remain clearly marked placeholders. ON Campus and NIKKY EMPIRE link to the supplied websites. Project descriptions and feature lists are in the locale files so they can be translated consistently.

## Football sequence and supplied images

The scroll-controlled sequence imports the original `image/scissors kick.jpg` and `image/ball.jpg` files directly. Keep those files in place. ScrollTrigger scrubs the player framing, the ball’s downward path and the wipe into the net image, and reverses the timeline when scrolling upward. The sequence uses a static two-image layout when `prefers-reduced-motion` is enabled. Adjust its duration in `.football-section` and its scrub/timeline values in `FootballSequence` in `src/app/page.tsx`.

## Translations and theme

Interface text and case study copy are in `src/locales/en.ts`, `src/locales/fr.ts` and `src/locales/es.ts`. Keep the three locale structures and project order aligned. English is the fallback. The language and theme choices are saved in local storage. Theme colors and responsive styles are in `src/app/globals.css`.

## Mockups and metadata

Project panels are labeled CSS concept mockups. Replace the `Preview` component with optimized screenshots when you have verified images. Page metadata is in `src/app/layout.tsx`; client-side updates translate the title and description to match the selected language. Email and social links stay hidden until you add real values in the config file.
