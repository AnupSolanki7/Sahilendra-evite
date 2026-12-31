# Sahilendra Evite

A mobile-first invitation built with Next.js App Router, React and TypeScript. Tap the pearl monogram to untie the satin bow. The loops roll in as the ends pull free. Four velvet flaps fold outward from the centre and pearls rise to reveal the invitation. A second tap or Escape skips the opening. The site respects reduced motion, provides keyboard controls and keeps the wedding details readable when JavaScript is disabled.

The first tap on the envelope starts a 40-second music loop. Guests can pause or resume it with the sound button. They can also scratch or tap the gold heart, save the guest welcome in Google Calendar or download the full itinerary, swipe through photos, check the countdown, find directions and prepare a WhatsApp RSVP. The replay control returns to the envelope.

## Client details

Shailendra and Shweta’s guest welcome starts at 6 PM IST on 25 January 2027. The countdown, heart, metadata and Google Calendar use the same arrival time. The timeline continues into 26 January for the midnight Vaidik Vivah and morning Vidai.

Edit [src/data/wedding.ts](src/data/wedding.ts) and rebuild before sharing.

- The couple’s first names supply the opening, monogram, signature, calendar and WhatsApp reply. Only publish approved family details. Keep home addresses private.
- Use local ISO timestamps with the UTC offset for timed events. Dates without a time generate free, date-only calendar reminders. The pre-wedding events include separate dates for each family and named colour swatches for the dress guide. The venue link is shared by the invitation and calendar exports.
- The gallery uses six WebP photographs in `public/photos`. Set each photo’s `position` to keep the couple in frame on small screens.
- The soundtrack in `public/audio` contains only the first 40 seconds of the supplied recording, with a short fade at the end.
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
