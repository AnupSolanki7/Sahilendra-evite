"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { coupleName, eventDate, eventTime, formatDate, wedding } from "@/data/wedding";
import { googleCalendarUrl } from "@/lib/calendar";
import { Heading, Icon } from "./Ornaments";

const { startsAt } = wedding.arrival;
const width = 540;
const height = 480;
const outline = "M270 476C228 429 4 302 4 151C4 -8 191 -44 270 80C349 -44 536 -8 536 151C536 302 312 429 270 476Z";

function paintGold(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return 0;
  const path = new Path2D(outline);
  const metal = ctx.createLinearGradient(0, 0, width, height);
  ["#ad6b22", "#ffedb1", "#eab053", "#fff1ba", "#cc852d", "#ffdf85"].forEach(
    (color, i) => metal.addColorStop(i / 5, color)
  );
  ctx.save();
  ctx.clip(path);
  ctx.fillStyle = metal;
  ctx.fillRect(0, 0, width, height);

  // Speckled foil with scattered four-point highlights.
  for (let i = 0; i < 32000; i++) {
    const x = Math.random() * width;
    const y = Math.random() * height;
    const size = 1 + Math.random() * 3;
    ctx.fillStyle = Math.random() > .32 ? "#fff6c584" : "#7b3b0d6b";
    ctx.fillRect(x, y, size, size);
    if (i % 450 === 0) {
      ctx.fillStyle = "white";
      ctx.shadowColor = "white";
      ctx.shadowBlur = 9;
      ctx.font = (11 + Math.random() * 34) + "px serif";
      ctx.fillText("✦", x, y);
      ctx.shadowBlur = 0;
    }
  }
  ctx.restore();
  return foilRemaining(ctx);
}

function foilRemaining(ctx: CanvasRenderingContext2D) {
  const { data } = ctx.getImageData(0, 0, width, height);
  let area = 0;
  // Sampling every 8th pixel on every 8th row is sufficient for a reveal threshold.
  for (let y = 0; y < height; y += 8) {
    for (let x = 0; x < width; x += 8) {
      if (data[(y * width + x) * 4 + 3] > 127) area++;
    }
  }
  return area;
}

function SaveDate() {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" className="gold-button" aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}>
        <Icon name="calendar" /> Save the Date
      </button>
      <dialog ref={dialog} aria-labelledby="save-heading"
        onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
        <div className="calendar-options">
          <button className="close" type="button" aria-label="Close calendar options"
            onClick={() => dialog.current?.close()}><Icon name="close" /></button>
          <h3 id="save-heading">Save the Date</h3>
          <p>
            {eventDate(startsAt)}<br />
            {eventTime(startsAt)} IST onwards<br />
            {wedding.arrival.venue.name}, {wedding.arrival.venue.city}
          </p>
          <a href={googleCalendarUrl(coupleName, wedding.arrival)} target="_blank" rel="noopener noreferrer">
            <Icon name="calendar" /> Google Calendar · Guest Welcome
          </a>
          <a href="/wedding.ics" download="wedding.ics">
            <Icon name="down" /> All events · Apple / Outlook (.ics)
          </a>
        </div>
      </dialog>
      <noscript><a href="/wedding.ics" download>Download the wedding calendar</a></noscript>
    </>
  );
}

export default function DateReveal() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const initialArea = useRef(0);
  const last = useRef<{ x: number; y: number } | null>(null);
  const distance = useRef(0);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (!canvas.current) return;
    initialArea.current = paintGold(canvas.current);
    if (!initialArea.current) setRevealed(true);
  }, []);

  function scratch(e: PointerEvent<HTMLButtonElement>) {
    if (!e.isPrimary || !canvas.current || revealed) return;
    if (e.type === "pointerdown") {
      e.currentTarget.setPointerCapture(e.pointerId);
      distance.current = 0;
    } else if (!last.current) return;

    const ctx = canvas.current.getContext("2d");
    if (!ctx) return;
    const rect = canvas.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) * width / rect.width;
    const y = (e.clientY - rect.top) * height / rect.height;
    const start = last.current ?? { x, y };
    distance.current += Math.hypot(x - start.x, y - start.y);
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineWidth = 88;
    ctx.beginPath();
    ctx.moveTo(start.x, start.y);
    ctx.lineTo(x, y);
    ctx.stroke();
    last.current = { x, y };
    if (foilRemaining(ctx) < initialArea.current * .65) setRevealed(true);
  }

  return (
    <section className="date-section">
      <div aria-live="polite">
        <Heading>{revealed ? "Our Forever Begins" : "Scratch to Reveal"}</Heading>
        {revealed && <span className="sr-only">{eventDate(startsAt)}, {eventTime(startsAt)}</span>}
      </div>
      <div className="heart-wrap" data-revealed={revealed}>
        <svg className="heart-base" viewBox="0 0 540 480" aria-hidden="true">
          <path fill="#fff6df" stroke="#ecc888" strokeWidth="5" d={outline} />
          <path fill="none" stroke="#b68b49" strokeWidth="2" strokeDasharray="3 6"
            transform="translate(14 12) scale(.95)" d={outline} />
        </svg>
        <time dateTime={startsAt}>
          <small>{formatDate(startsAt, { weekday: "long" })}</small>
          <strong>{formatDate(startsAt, { day: "numeric", month: "long" })}</strong>
          <span>{formatDate(startsAt, { year: "numeric" })}</span>
          <small>{eventTime(startsAt)}</small>
        </time>
        <button type="button" className="foil" aria-label="Scratch or tap to reveal the wedding date"
          disabled={revealed} onPointerDown={scratch} onPointerMove={scratch}
          onLostPointerCapture={() => { last.current = null; }}
          onClick={e => { if (e.detail === 0 || distance.current < 18) setRevealed(true); }}>
          <canvas ref={canvas} width={width} height={height} />
        </button>
        {revealed && (
          <div className="confetti" aria-hidden="true">
            {Array.from({ length: 36 }, (_, i) => (
              <i key={i} style={{ "--angle": i * 10 + "deg", "--reach": 110 + i * 29 % 90 + "px" } as CSSProperties} />
            ))}
          </div>
        )}
      </div>
      <SaveDate />
    </section>
  );
}
