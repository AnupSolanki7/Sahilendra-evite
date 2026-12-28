# Sahilendra Evite

A mobile-first wedding invitation built with Next.js App Router, React and TypeScript. The cover fills a portrait phone screen. On a larger screen, the envelope rests on a silk background.

Tap or click to lift the seal and reveal the ribbon-bound invitation. A second tap or Escape skips the opening. The invitation honours reduced motion, includes a replay button and remains readable without JavaScript.

## Personalise the invitation

The current content is a **demo** using Ananya and Rohan's 4–5 December 2026 itinerary from [wedding-demo](https://github.com/AnupSolanki7/wedding-demo). The portrait and palace illustration are generated samples. The map links point to general areas. Confirm the details before sending to guests.

Edit [src/data/wedding.ts](src/data/wedding.ts) to customise the site.

- Set the two names in `couple`. The seal, page title, invitation, closing signature and calendar use these names.
- Set `ceremony` and update the ordered `events` list. Keep the ceremony in that list. Use unique event IDs and ISO timestamps with the correct UTC offset. Set `timeZone` and `country` to match the venue.
- Replace the sample venue names, addresses and `mapUrl` values with the confirmed Google Maps pins. The wedding and Varmala share a venue object in the sample.
- Put approved artwork in [public/art](public/art) and update `portrait` and `venueIllustration`. The oval photo uses CSS `object-position` from the data file. This repository is public. Only commit photos cleared for public use.
- Adjust the invitation wording in [src/app/page.tsx](src/app/page.tsx). Review long names on a narrow screen.

## Local development

Use Node.js 22.13 or newer with npm.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The production build exports a static site, including the calendar file.

```sh
npm run typecheck
npm test
npm run build
npm start
```

## Hosting

Serve the contents of `out/` at the root of a static host. On Vercel, use the Next.js preset with the repository root as the project directory. All fonts and artwork are bundled locally. No API keys or database are needed.

## Implementation

- [InvitationExperience.tsx](src/components/InvitationExperience.tsx) controls opening, skipping, focus and replay.
- [stationery.css](src/app/stationery.css) controls the paper folds, monogram, ribbon, animation timing and letterpress layout.
- [globals.css](src/app/globals.css) styles the portrait, venue and schedule.
- [calendar.ts](src/lib/calendar.ts) produces the downloadable iCalendar file with UTC start times and event locations.
