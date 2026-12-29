import { test } from "node:test";
import assert from "node:assert/strict";
import { googleCalendarUrl } from "../src/lib/calendar.ts";
import { coupleName, wedding } from "../src/data/wedding.ts";
import { composeReply, timeRemaining, whatsappUrl } from "../src/lib/guest.ts";

test("countdown crosses midnight, handles a late visit and never goes negative", () => {
  const target = Date.parse(wedding.ceremony.startsAt);
  assert.deepEqual(timeRemaining(target, target - 90061000), { days: 1, hours: 1, minutes: 1, seconds: 1 });
  for (const delta of [0, 500, 90061000]) {
    assert.deepEqual(timeRemaining(target, target + delta), { days: 0, hours: 0, minutes: 0, seconds: 0 });
  }
});

test("calendar link encodes the venue and India start time in UTC", () => {
  const params = new URL(googleCalendarUrl(coupleName, wedding.ceremony)).searchParams;
  const utc = new Date(wedding.ceremony.startsAt).toISOString().replace(/[-:]/g, "").slice(0,15) + "Z";
  assert.equal(params.get("dates").split("/")[0], utc);
  assert.ok(params.get("text").includes(coupleName));
  assert.ok(params.get("location").includes(wedding.ceremony.venue.name));
});

test("WhatsApp drafts preserve optional notes, names and special characters", () => {
  const reply = composeReply(coupleName, "  A & B  ", "Yes", "બધાઈ! #1 + 2?");
  assert.equal(reply, `Wedding RSVP for ${coupleName}\nA & B\nYes\nબધાઈ! #1 + 2?`);
  const url = new URL(whatsappUrl("", reply));
  assert.equal(url.pathname, "/");
  assert.equal(url.searchParams.get("text"), reply);
  assert.equal(new URL(whatsappUrl("+91 123-456", reply)).pathname, "/91123456");
  assert.ok(composeReply("A & B", "Guest", "No", "  ").endsWith("No"));
});
