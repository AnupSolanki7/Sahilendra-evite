"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { coupleName, initials, wedding } from "@/data/wedding";
import { Icon } from "./Ornaments";
import ScriptText from "./ScriptText";

type Stage = "closed" | "opening" | "open";

function Soundtrack() {
  const player = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);

  function toggle() {
    const audio = player.current;
    if (!audio) return;
    setError(false);
    if (!audio.paused) audio.pause();
    else {
      audio.volume = 0.5;
      audio.play().catch(() => setError(true));
    }
  }

  return (
    <>
      <audio ref={player} loop preload="none" src={wedding.soundtrack}
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button type="button" className="sound" aria-label={playing ? "Pause music" : "Play music"} onClick={toggle}>
        <Icon name={playing ? "sound" : "mute"} />
      </button>
      {error && <span role="status" className="music-error">Music unavailable</span>}
    </>
  );
}

// Both sides of the hinged flap pivot along the top of the envelope.
// The back sits below the letter, while the pocket and seal sit above it.
function Flap({ inside = false }: { inside?: boolean }) {
  return (
    <span className="hinge">
      <span className="flap">
        <span className="seam left" />
        <span className="seam right" />
        {!inside && <span className="peacocks"><i className="glint" /></span>}
      </span>
    </span>
  );
}

function EnvelopeFront() {
  return (
    <>
      <span className="pocket">
        <span className="fold left" />
        <span className="fold right" />
        <span className="inscription">
          <span className="names script"><ScriptText text={coupleName} /></span>
        </span>
        <span className="open-hint">Tap to Open</span>
        <i className="glint" />
      </span>
      <Flap />
      <span className="seal">
        <svg viewBox="0 0 100 100">
          <text x="38" y="55">{initials[0]}</text>
          <text x="56" y="68">{initials[1]}</text>
        </svg>
        <i className="glint" />
      </span>
    </>
  );
}

function GoldDust() {
  return (
    <span className="gold-dust" aria-hidden="true">
      {Array.from({ length: 42 }, (_, i) => (
        <i key={i} style={{
          left: (i * 37 % 101) + "%",
          width: (2 + i * 17 % 6) + "px",
          "--sway": ((i % 2 ? 1 : -1) * (24 + i * 47 % 90)) + "px",
          animationDelay: (2.13 + (i * 23 % 67) / 75) + "s",
          animationDuration: (1.45 + (i * 11 % 31) / 45) + "s",
        } as CSSProperties} />
      ))}
    </span>
  );
}

export default function InvitationExperience({ children }: { children: ReactNode }) {
  const [stage, setStage] = useState<Stage>("closed");
  const [playback, setPlayback] = useState(0);
  const cover = useRef<HTMLButtonElement>(null);
  const card = useRef<HTMLElement>(null);
  const envelope = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (stage === "open") card.current?.focus({ preventScroll: true });
    if (stage === "closed") {
      window.scrollTo({ top: 0, behavior: "instant" });
      if (playback) cover.current?.focus({ preventScroll: true });
    }
    if (stage === "opening") {
      // Keep the invitation usable if animations are disabled or interrupted.
      const timer = window.setTimeout(() => setStage("open"), 5400);
      return () => window.clearTimeout(timer);
    }
  }, [stage, playback]);

  function open() {
    const skip = stage === "opening" || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (skip || !card.current || !envelope.current) {
      setStage("open");
      return;
    }

    // Fit the real invitation inside the pocket. Measure once on tap so the
    // CSS animation can use transforms throughout, even on a short screen.
    const sleeve = envelope.current.getBoundingClientRect();
    const page = card.current.getBoundingClientRect();
    const scale = .94 * Math.min(sleeve.width / page.width, sleeve.height / page.height);
    card.current.style.setProperty("--letter-scale", String(scale));
    card.current.style.setProperty("--letter-top", (sleeve.top + .03 * sleeve.height - page.top) + "px");
    setStage("opening");
  }

  function replay() {
    setPlayback(count => count + 1);
    if (window.location.hash) {
      window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    }
    setStage("closed");
  }

  return (
    <main data-stage={stage}>
      {wedding.soundtrack && <Soundtrack />}
      {stage !== "open" && (
        <div className="sleeve-back" aria-hidden="true">
          <div className="envelope"><Flap inside /></div>
        </div>
      )}
      {stage !== "open" && (
        <button
          ref={cover}
          className="cover"
          type="button"
          aria-label={stage === "closed" ? `Open wedding invitation for ${coupleName}` : "Skip opening animation"}
          onClick={open}
          onKeyDown={e => { if (e.key === "Escape" && stage === "opening") setStage("open"); }}
          onAnimationEnd={e => {
            if (e.target === e.currentTarget && e.animationName === "unseal") setStage("open");
          }}
        >
          <span className="envelope" ref={envelope} aria-hidden="true"><EnvelopeFront /></span>
          {stage === "opening" && <GoldDust />}
        </button>
      )}
      <article key={playback} inert={stage === "opening"} className="invitation" tabIndex={-1} ref={card} aria-labelledby="couple">
        {children}
        <footer>
          <p>We can’t wait to celebrate with you!</p>
          <p className="signature script"><ScriptText text={coupleName} /></p>
          <button className="replay text-link" type="button" onClick={replay}>
            <Icon name="replay" /> Replay invitation
          </button>
        </footer>
      </article>
    </main>
  );
}
