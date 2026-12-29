import { test } from "node:test";
import assert from "node:assert/strict";
import { makeCalendar } from "../src/lib/calendar.ts";
import { wedding, coupleName, formatDate } from "../src/data/wedding.ts";

test("the same ceremony and time appear on the invitation and in the itinerary", () => {
  assert.ok(wedding.events.includes(wedding.ceremony));
  assert.equal(new Set(wedding.events.map(e => e.id)).size, wedding.events.length);
  assert.equal(
    formatDate("2026-12-05T00:10:00+05:30", { dateStyle: "long" }),
    "5 December 2026"
  );
});

test("export includes all events at their exact instants and venue links", () => {
  const ics = makeCalendar(coupleName, wedding.events);
  const entries = ics.replaceAll("\r\n ", "").split("BEGIN:VEVENT\r\n").slice(1);
  assert.equal(entries.length, wedding.events.length);
  wedding.events.forEach(({ startsAt, venue, name }, i) => {
    const utc = entries[i].match(/DTSTART:(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})Z/);
    assert.ok(utc);
    const end = new Date(Date.parse(startsAt) + wedding.events[i].durationMinutes * 60000);
    assert.ok(entries[i].includes("DTEND:" + end.toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z"));
    const [, y, m, d, hh, mm, ss] = utc;
    assert.equal(Date.parse(`${y}-${m}-${d}T${hh}:${mm}:${ss}Z`), Date.parse(startsAt));
    assert.ok(entries[i].replace(/\\([,;\\])/g, "$1").includes(name));
    assert.ok(entries[i].replace(/\\([,;\\])/g, "$1").includes(venue.mapUrl));
  });
});

test("escaping and line folding keep long multilingual names intact", () => {
  const name = "શુભ લગ્ન".repeat(12) + ",\\;\r\n";
  const file = makeCalendar(name, wedding.events);
  assert.ok(file.split("\r\n").every(line => Buffer.byteLength(line) <= 75));
  assert.ok(file.replaceAll("\r\n ", "").includes("શુભ લગ્ન".repeat(12) + "\\,\\\\\\;\\n"));
});
