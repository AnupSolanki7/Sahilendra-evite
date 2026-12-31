"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";
import { coupleName, initials, wedding } from "@/data/wedding";
import { HeartRule, Icon } from "./Ornaments";
import ScriptText from "./ScriptText";

type Stage = "closed" | "opening" | "open";

function playMusic(audio: HTMLAudioElement) {
  audio.volume = 0.5;
  return audio.play();
}

function Soundtrack({ player }: { player: RefObject<HTMLAudioElement | null> }) {
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);

  function toggle() {
    const audio = player.current;
    if (!audio) return;
    setError(false);
    if (!audio.paused) audio.pause();
    else playMusic(audio).catch(error => {
      if (error.name !== "AbortError") setError(true);
    });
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

function Envelope() {
  return (
    <span className="envelope" aria-hidden="true">
      {/* Tint only the satin so the original gold piping keeps its colour. */}
      <svg width="0" height="0" className="ribbon-filter">
        <defs>
          <filter id="ruby-satin" colorInterpolationFilters="sRGB">
            <feColorMatrix in="SourceGraphic" result="satin" values="
              0 0 0 0 0
              0 0 0 0 0
              0 0 0 0 0
              -15 0 15 0 0" />
            <feColorMatrix in="SourceGraphic" values="
              0 0 1.31 0 .055
              .4 .6 -.28 0 0
              .45 .4 -.09 0 0
              0 0 0 1 0" />
            <feComposite in2="satin" operator="in" />
            <feComposite in2="SourceGraphic" operator="atop" />
          </filter>
        </defs>
      </svg>
      <span className="side-panel left"><span className="wing" /></span>
      <span className="side-panel right"><span className="wing" /></span>
      <span className="lower-flap">
        <span className="half left" />
        <span className="half right" />
      </span>
      <span className="hinge">
        <span className="flap" />
        <span className="cover-greeting">
          <span className="script"><ScriptText text={coupleName} /></span>
          <span id="cover-message">You are cordially invited <span>to our wedding</span></span>
          <HeartRule />
        </span>
        {["left", "right"].map(side => (
          <span className={`half ${side}`} key={side}>
            <span className="edging" />
            <span className="ribbon">
              <span className="tail" />
              <span className="loop" />
            </span>
          </span>
        ))}
        <span className="brooch">
          <svg viewBox="0 0 100 100">
            <text x="35" y="56">{initials[0]}</text>
            <text x="61" y="68">{initials[1]}</text>
          </svg>
          <span className="pendant" />
        </span>
      </span>
      <span className="open-hint">Tap to Open</span>
    </span>
  );
}

// A deterministic spread keeps server and client markup identical.
function Pearls() {
  return (
    <span className="pearls" aria-hidden="true">
      {Array.from({ length: 64 }, (_, i) => (
        <span key={i} style={{
          left: (i * 37 % 101) + "%",
          width: (4 + i * 17 % 23) + "px",
          "--sway": ((i % 2 ? 1 : -1) * (24 + i * 47 % 90)) + "px",
          animationDelay: (3.68 + (i * 23 % 67) / 54) + "s",
          animationDuration: (1.42 + (i * 11 % 31) / 37) + "s",
        } as CSSProperties} />
      ))}
    </span>
  );
}

export default function InvitationExperience({ children }: { children: ReactNode }) {
  const [stage, setStage] = useState<Stage>("closed");
  const [playback, setPlayback] = useState(0);
  const player = useRef<HTMLAudioElement>(null);
  const cover = useRef<HTMLButtonElement>(null);
  const card = useRef<HTMLElement>(null);

  useEffect(() => {
    if (stage === "open") card.current?.focus({ preventScroll: true });
    if (stage === "closed") {
      window.scrollTo({ top: 0, behavior: "instant" });
      if (playback) cover.current?.focus({ preventScroll: true });
    }
    if (stage === "opening") {
      // Keep the invitation usable if animations are disabled or interrupted.
      const timer = window.setTimeout(() => setStage("open"), 7200);
      return () => window.clearTimeout(timer);
    }
  }, [stage, playback]);

  function open() {
    // Start within the first tap for mobile browsers. Respect a pause on the cover.
    const audio = player.current;
    if (stage === "closed" && playback === 0 && audio?.paused && !audio.played.length) {
      playMusic(audio).catch(() => { /* The sound button lets guests retry. */ });
    }
    const skip = stage === "opening" || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setStage(skip ? "open" : "opening");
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
      {wedding.soundtrack && <Soundtrack player={player} />}
      {stage !== "open" && (
        <button
          ref={cover}
          className="cover"
          type="button"
          aria-label={stage === "closed" ? `Open wedding invitation for ${coupleName}` : "Skip opening animation"}
          aria-describedby={stage === "closed" ? "cover-message" : undefined}
          onClick={open}
          onKeyDown={e => { if (e.key === "Escape" && stage === "opening") setStage("open"); }}
          onAnimationEnd={e => {
            if (e.target === e.currentTarget && e.animationName === "unseal") setStage("open");
          }}
        >
          <Envelope />
          {stage === "opening" && <Pearls />}
        </button>
      )}
      <article key={playback} inert={stage === "opening"} className="invitation" tabIndex={-1} ref={card} aria-labelledby="couple">
        {children}
        <footer>
          <p>{wedding.closing}</p>
          <p>With love,</p>
          <p className="signature script"><ScriptText text={coupleName} /></p>
          <p>and {wedding.families}.</p>
          <button className="replay text-link" type="button" onClick={replay}>
            <Icon name="replay" /> Replay invitation
          </button>
        </footer>
      </article>
    </main>
  );
}
