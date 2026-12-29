"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { coupleName, wedding } from "@/data/wedding";
import { composeReply, timeRemaining, whatsappUrl } from "@/lib/guest";
import { Heading, Icon } from "./Ornaments";

export function Gallery() {
  const [active, setActive] = useState(0);
  const start = useRef<number | null>(null);
  const { photos } = wedding;

  function step(direction: number) {
    setActive(current => (current + direction + photos.length) % photos.length);
  }

  return (
    <section className="gallery" aria-roledescription="carousel" aria-label="Wedding photos"
      onKeyDown={e => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}>
      <div className="photos" style={{ transform: `translateX(-${active * 100}%)` }}
        onPointerDown={e => {
          if (!e.isPrimary) return;
          start.current = e.clientX;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerCancel={() => { start.current = null; }}
        onPointerUp={e => {
          if (!e.isPrimary || start.current === null) return;
          const distance = e.clientX - start.current;
          if (Math.abs(distance) > 35) step(distance < 0 ? 1 : -1);
          start.current = null;
        }}>
        {photos.map(({ src, position, alt }, i) => (
          <img key={src} src={src} style={{ objectPosition: position }} alt={alt}
            aria-hidden={i !== active} loading="lazy" draggable={false} />
        ))}
      </div>
      <span className="sr-only" aria-live="polite">{photos[active].alt}</span>
      {photos.length > 1 && (
        <>
          <button className="previous" aria-label="Previous photo" type="button" onClick={() => step(-1)}>
            <Icon name="back" />
          </button>
          <button className="next" aria-label="Next photo" type="button" onClick={() => step(1)}>
            <Icon name="next" />
          </button>
          <div className="dots">
            {photos.map((photo, i) => (
              <button key={photo.src} type="button" aria-label={`Show photo ${i + 1}`}
                aria-pressed={active === i} onClick={() => setActive(i)} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

const target = Date.parse(wedding.ceremony.startsAt);
const units = ["days", "hours", "minutes", "seconds"] as const;

export function Countdown() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    if (target <= Date.now()) return;
    const timer = window.setInterval(() => {
      setNow(Date.now());
      if (target <= Date.now()) window.clearInterval(timer);
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const remaining = now === null ? null : timeRemaining(target, now);
  return (
    <section className="countdown">
      {now !== null && now >= target ? (
        <Heading>Our Forever Has Begun</Heading>
      ) : (
        <>
          <Heading>Counting Down to Forever</Heading>
          <div className="clock" role="timer" aria-label="Time until the wedding">
            {units.map(unit => (
              <div key={unit}>
                <span>{remaining ? String(remaining[unit]).padStart(2, "0") : "–"}</span>
                <small>{unit}</small>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export function RSVP() {
  const [draft, setDraft] = useState("");
  const [copied, setCopied] = useState(false);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fields = new FormData(e.currentTarget);
    const message = composeReply(coupleName, String(fields.get("name")), String(fields.get("response")), String(fields.get("note")));
    setDraft(message);
    setCopied(false);
    window.open(whatsappUrl(wedding.whatsapp, message), "_blank", "noopener,noreferrer");
  }

  return (
    <section className="rsvp">
      <Heading icon="mail">RSVP</Heading>
      <p>Please let us know if you can join us.</p>
      <form onSubmit={submit} onChange={() => setDraft("")}>
        <label>Your name
          <input name="name" autoComplete="name" required pattern=".*\S.*" maxLength={90} placeholder="Full name" />
        </label>
        <label>Will you be attending?
          <select name="response" required defaultValue="">
            <option value="" disabled>Select your response</option>
            <option>Yes, I’ll be there!</option>
            <option>Sorry, I can’t make it</option>
          </select>
        </label>
        <label>Message <span>(optional)</span>
          <textarea name="note" rows={3} maxLength={500} placeholder="A note for the couple" />
        </label>
        <button type="submit" className="gold-button">Continue to WhatsApp</button>
      </form>
      <small>{wedding.whatsapp ? "Tap Send in WhatsApp to complete your RSVP." :
        "Choose the couple’s chat in WhatsApp, then tap Send to complete your RSVP."}</small>
      {draft && (
        <div className="draft">
          <p>You can also share this reply yourself.</p>
          <p>{draft}</p>
          <button type="button" className="text-link" onClick={async () => {
            try {
              await navigator.clipboard.writeText(draft);
              setCopied(true);
            } catch {
              window.prompt("Copy your RSVP", draft);
            }
          }}>{copied ? "Reply copied" : "Copy reply"}</button>
        </div>
      )}
    </section>
  );
}
