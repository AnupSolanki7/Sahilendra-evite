"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { coupleName, wedding } from "@/data/wedding";
import { composeReply, timeRemaining, whatsappUrl } from "@/lib/guest";
import { Heading, HeartRule, Icon } from "./Ornaments";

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

const target = Date.parse(wedding.arrival.startsAt);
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

export function DressCodeGuide() {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button type="button" className="gold-button dress-button" aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}>
        <Icon name="palette" /> View Colour Guide
      </button>
      <dialog className="dress-guide" ref={dialog} aria-labelledby="dress-title"
        onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
        <button type="button" className="close" aria-label="Close dress code"
          onClick={() => dialog.current?.close()}><Icon name="close" /></button>
        <div className="dress-content">
          <h3 id="dress-title" className="script">Dress Code</h3>
          <HeartRule />
          {wedding.preWedding.map(event => (
            <div className="dress-palette" key={event.id}>
              <h4 className="day">{event.name}</h4>
              <p>{event.theme}</p>
              <ul aria-label={`${event.name} colours`}>
                {event.colours.map(({ name, hex }) => (
                  <li key={hex}>
                    <span className="swatch" aria-hidden="true" style={{ backgroundColor: hex }} />
                    <span className="shade-name">{name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </dialog>
    </>
  );
}

export function RSVP() {
  const [name, setName] = useState("");
  const [attending, setAttending] = useState("");
  const [note, setNote] = useState("");
  const [canShare, setCanShare] = useState(false);
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  const link = useRef<HTMLAnchorElement>(null);
  const draft = composeReply(coupleName, name, attending, note);

  useEffect(() => {
    setCanShare(typeof navigator.share === "function");
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    // Enter in the name field should use the same link as a tap.
    event.preventDefault();
    link.current?.click();
  }

  async function copyReply() {
    try {
      await navigator.clipboard.writeText(draft);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }

  async function shareReply() {
    try {
      await navigator.share({ text: draft });
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setStatus("manual");
    }
  }

  return (
    <section className="rsvp">
      <Heading icon="mail">RSVP</Heading>
      <p>Please let us know if you can join us.</p>
      <form onSubmit={submit} onChange={() => setStatus("idle")}>
        <label>Your name
          <input name="name" autoComplete="name" required pattern=".*\S.*" maxLength={90} placeholder="Full name"
            value={name} onChange={e => setName(e.target.value)} />
        </label>
        <label>Will you be attending?
          <select name="response" required value={attending} onChange={e => setAttending(e.target.value)}>
            <option value="" disabled>Select your response</option>
            <option>Yes, I’ll be there!</option>
            <option>Sorry, I can’t make it</option>
          </select>
        </label>
        <label>Message <span>(optional)</span>
          <textarea name="note" rows={3} maxLength={500} placeholder="A note for the couple"
            value={note} onChange={e => setNote(e.target.value)} />
        </label>
        {draft ? (
          <a ref={link} className="gold-button" href={whatsappUrl(wedding.whatsapp, draft)}
            target="_top" rel="noreferrer" aria-describedby="rsvp-help">Continue to WhatsApp</a>
        ) : (
          <button type="submit" className="gold-button">Continue to WhatsApp</button>
        )}
      </form>
      <small id="rsvp-help">{wedding.whatsapp ? "Tap Send in WhatsApp to complete your RSVP." :
        "Choose the couple’s chat in WhatsApp, then tap Send to complete your RSVP."}</small>
      {draft && (
        <div className="reply-options">
          <button type="button" className="text-link" onClick={copyReply} aria-live="polite">
            {status === "copied" ? "Reply copied" : "Copy reply"}
          </button>
          {canShare && <button type="button" className="text-link" onClick={shareReply}>Share reply</button>}
          {status === "manual" && (
            <label>Copy this reply and paste it into WhatsApp
              <textarea readOnly autoFocus rows={5} value={draft} onFocus={e => e.currentTarget.select()} />
            </label>
          )}
        </div>
      )}
    </section>
  );
}
