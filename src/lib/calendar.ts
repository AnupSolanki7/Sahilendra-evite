import type { Celebration } from "../data/wedding";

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

function endTime(start: Date, minutes: number) {
  return new Date(start.valueOf() + minutes * 60_000);
}

export function googleCalendarUrl(couple: string, event: Celebration) {
  const { startsAt, name, venue, dressCode } = event;
  const start = new Date(startsAt);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${couple} · ${name}`,
    dates: `${timestamp(start)}/${timestamp(endTime(start, event.durationMinutes))}`,
    location: [venue.name, venue.district, venue.city].join(", "),
    details: `Attire · ${dressCode}\n${venue.mapUrl}`,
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

  for (const { id, startsAt, durationMinutes, venue, dressCode, name: title } of events) {
    const start = timestamp(new Date(startsAt));
    lines.push(
      "BEGIN:VEVENT",
      `UID:${id}-${start}@sahilendra-evite`,
      `DTSTAMP:${created}`,
      `DTSTART:${start}`,
      "DTEND:" + timestamp(endTime(new Date(startsAt), durationMinutes)),
      "SUMMARY:" + escapeText(`${name} · ${title}`),
      "LOCATION:" + escapeText([venue.name, venue.district, venue.city].join(", ")),
      "DESCRIPTION:" + escapeText(`Attire · ${dressCode}\n${venue.mapUrl}`),
      "END:VEVENT",
    );
  }

  return [...lines, "END:VCALENDAR", ""].map(fold).join("\r\n");
}
