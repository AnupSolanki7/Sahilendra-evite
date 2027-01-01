import type { Celebration, Venue, wedding } from "../data/wedding";

function timestamp(date: Date) {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
}

function escapeText(value: string) {
  return value.replace(/[\\;,]/g, "\\$&").replace(/\r\n|\n|\r/g, "\\n");
}

// RFC 5545 counts bytes, so split only between (not inside) Unicode code points.
function fold(line: string) {
  const encoder = new TextEncoder();
  const parts: string[] = [];
  let size = 0;
  let part = "";
  for (const char of line) {
    const bytes = encoder.encode(char).length;
    if (size + bytes > 75) {
      parts.push(part);
      part = " ";
      size = 1;
    }
    part += char;
    size += bytes;
  }
  return [...parts, part].join("\r\n");
}

function location(venue: Venue) {
  return `${venue.name}, ${venue.address}`;
}

function details(event: Celebration) {
  return [event.description, event.venue?.mapUrl].filter(Boolean).join("\n");
}

export function googleCalendarUrl(couple: string, event: typeof wedding.arrival) {
  const start = new Date(event.startsAt);
  const end = new Date(event.endsAt);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${couple} · Wedding · ${event.name}`,
    dates: `${timestamp(start)}/${timestamp(end)}`,
    location: location(event.venue),
    details: details(event),
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}

export function makeCalendar(name: string, events: Celebration[]) {
  const created = timestamp(new Date());
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Sahilendra Evite//Wedding Invitation//EN",
    "CALSCALE:GREGORIAN",
    "X-WR-CALNAME:" + escapeText(name),
  ];

  for (const event of events) {
    const { id, startsAt, endsAt, venue, timeLabel } = event;
    const place = venue ? location(venue) : event.locationLabel;
    const dateOnly = !startsAt.includes("T");
    const start = dateOnly ? startsAt.replaceAll("-", "") : timestamp(new Date(startsAt));
    const summary = [name, event.name, timeLabel].filter(Boolean).join(" · ");
    lines.push(
      "BEGIN:VEVENT",
      `UID:${id}-${start}@sahilendra-evite`,
      `DTSTAMP:${created}`,
      ...(dateOnly ? [`DTSTART;VALUE=DATE:${start}`, "TRANSP:TRANSPARENT"] : [`DTSTART:${start}`]),
      ...(endsAt ? ["DTEND:" + timestamp(new Date(endsAt))] : []),
      "SUMMARY:" + escapeText(summary),
      ...(place ? ["LOCATION:" + escapeText(place)] : []),
      "DESCRIPTION:" + escapeText(details(event)),
      "END:VEVENT",
    );
  }

  return [...lines, "END:VCALENDAR", ""].map(fold).join("\r\n");
}
