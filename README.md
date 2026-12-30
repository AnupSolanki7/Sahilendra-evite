# Sahilendra Evite

A mobile-first invitation built with Next.js App Router, React and TypeScript. Tap the pearl monogram to untie the satin bow. The loops roll in as the ends pull free. Four velvet flaps fold outward from the centre and pearls rise to reveal the invitation. A second tap or Escape skips the opening. The site respects reduced motion, provides keyboard controls and keeps the wedding details readable when JavaScript is disabled.

Guests can play an original instrumental, scratch or tap the gold heart, save the ceremony in Google Calendar or download the full itinerary, swipe through photos, check the countdown, find directions and prepare a WhatsApp RSVP. The replay control returns to the envelope.

## Client details

The sample uses Ananya and Rohan's itinerary from [wedding-demo](https://github.com/AnupSolanki7/wedding-demo). Dates are advanced one year to 4–5 December 2027 for the live countdown demo. Names, addresses, calendar durations, menu, dress, travel and gift wording are examples. The photos are generated placeholders. The map shows the Baner area in Pune.

Edit [src/data/wedding.ts](src/data/wedding.ts) and rebuild before sharing.

- Update `couple`. The initials, opening, closing signature and calendar use these names. Optional `brideParents` and `groomParents` appear below the names when filled in.
- Set the time zone, country, main ceremony and ordered `events` list. Keep the ceremony in the list, use unique event IDs and include the local UTC offset in every ISO timestamp. Events on the ceremony date appear in the timeline. Earlier events appear under Pre-Wedding Events. Replace the sample 60-minute calendar durations with the actual lengths.
- Supply `mapUrl` for each venue and a Google Maps `embedUrl` for the wedding map. The demo links point to general areas. Verify the final pins.
- Confirm the guest instructions and replace the `photos` array with approved images, descriptions and crop positions. Keep the array non-empty. Set `soundtrack` to an empty string to remove the audio control. The repository is public, so use only assets and contact details approved for publication.
- Set `whatsapp` to the host’s full international phone number with country code. Leaving it empty opens WhatsApp’s chat picker. Guests review and send their own reply. After entering their name and attendance, guests can follow the direct link, copy their reply or use their device’s share menu when available. This static site does not store replies or send messages automatically.

## Development

Use Node.js 22.13 or newer and npm.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run the checks and serve the production export locally with the following commands.

```sh
npm run typecheck
npm test
npm run build
npm start
```

## Hosting

Serve `out/` at the domain root. The static export includes the calendar file at `/wedding.ics`. Fonts, photos, stationery artwork and the music loop are bundled locally. Google Maps, Google Calendar and WhatsApp require network access. No backend or API keys are needed.

## Implementation

- [InvitationExperience.tsx](src/components/InvitationExperience.tsx) and [stationery.css](src/app/stationery.css) control the envelope folds, bow, monogram, pearls, audio, skip and replay. The ribbon filter tints the original satin red while preserving its gold piping. The velvet uses the original embossed texture as a luminance layer.
- [page.tsx](src/app/page.tsx) and [globals.css](src/app/globals.css) define the invitation sections and responsive layout.
- [DateReveal.tsx](src/components/DateReveal.tsx) draws the scratchable foil and opens the calendar choices.
- [GuestFeatures.tsx](src/components/GuestFeatures.tsx) includes the gallery, countdown and RSVP.
- [calendar.ts](src/lib/calendar.ts) and [guest.ts](src/lib/guest.ts) contain the calendar, time and messaging helpers.
