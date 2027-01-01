import { test } from "node:test";
import assert from "node:assert/strict";
import { makeCalendar } from "../src/lib/calendar.ts";
import { calendarEvents, wedding, coupleName, eventDate, eventTime, initials } from "../src/data/wedding.ts";

const entries = makeCalendar(coupleName, calendarEvents).replaceAll("\r\n ", "").split("BEGIN:VEVENT\r\n").slice(1);

test("the invite starts at guest arrival and continues past midnight in India", () => {
  assert.equal(coupleName, "Shailendra & Shweta");
  assert.deepEqual(initials, ["S", "S"]);
  assert.equal(wedding.events[0], wedding.arrival);
  assert.deepEqual(wedding.events.map(e => [eventDate(e.startsAt), e.timeLabel ?? eventTime(e.startsAt)]), [
    ["Monday, 25 January 2027", "6:00 PM"],
    ["Monday, 25 January 2027", "7:00 PM"],
    ["Tuesday, 26 January 2027", "12:00 AM"],
    ["Tuesday, 26 January 2027", "Morning"],
  ]);
});

test("both families have separate Haldi and Mehendi reminders at home at 6 PM IST", () => {
  assert.equal(entries.length, 8);
  assert.equal(new Set(entries.map(entry => entry.match(/UID:(.+)/)[1])).size, entries.length);
  for (const [name, date] of [
    ["Haldi · Bride’s Side", "20270123"],
    ["Haldi · Groom’s Side", "20270124"],
    ["Mehendi · Bride’s Side", "20270124"],
    ["Mehendi · Groom’s Side", "20270124"],
  ]) {
    const entry = entries.find(item => item.includes(name));
    assert.ok(entry.includes(`DTSTART:${date}T123000Z`));
    assert.ok(entry.includes("DESCRIPTION:6:00 PM onwards"));
    assert.ok(entry.includes("LOCATION:At home\r\n"));
    assert.doesNotMatch(entry, /VALUE=DATE|TRANSP:TRANSPARENT|DTEND:|Lakshmi Garden|share\.google/i);
  }
});

test("the wedding calendar preserves the venue, three precise instants and morning Vidai", () => {
  assert.equal(wedding.arrival.venue.mapUrl, "https://share.google/AuZGVv18fJtNC07fu");
  for (const [name, start] of [
    ["Guest Welcome", "DTSTART:20270125T123000Z"],
    ["Varmala Ceremony", "DTSTART:20270125T133000Z"],
    ["Vaidik Vivah", "DTSTART:20270125T183000Z"],
    ["Vidai · Morning", "DTSTART;VALUE=DATE:20270126"],
  ]) {
    const entry = entries.find(item => item.includes(name));
    assert.ok(entry.includes(start));
    assert.ok(entry.includes("LOCATION:Lakshmi Garden"));
    assert.ok(entry.includes(wedding.arrival.venue.mapUrl));
  }
  assert.ok(entries.find(entry => entry.includes("Guest Welcome")).includes("DTEND:20270125T133000Z"));
});

test("escaping and line folding keep long multilingual names intact", () => {
  const name = "શુભ લગ્ન".repeat(12) + ",\\;\r\n";
  const file = makeCalendar(name, calendarEvents);
  assert.ok(file.split("\r\n").every(line => Buffer.byteLength(line) <= 75));
  assert.ok(file.replaceAll("\r\n ", "").includes("શુભ લગ્ન".repeat(12) + "\\,\\\\\\;\\n"));
});
