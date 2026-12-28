"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { coupleName, initials } from "@/data/wedding";
import ScriptText from "./ScriptText";

type Stage = "closed" | "opening" | "open";

function WaxSeal() {
  return (
    <span className="wax">
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <text x="39" y="59">{initials[0]}</text>
        <text x="56" y="69">{initials[1]}</text>
      </svg>
    </span>
  );
}

function Envelope() {
  return (
    <span className="envelope" aria-hidden="true">
      <span className="pocket">
        <span className="side-folds" />
        <span className="front-fold">
          <span className="paper" />
        </span>
      </span>
      <span className="hinge">
        <span className="flap">
          <span className="paper" />
        </span>
        <WaxSeal />
      </span>
      <span className="inscription">
        <span className="cover-names script"><ScriptText text={coupleName} /></span>
        <span className="open-hint caps">
          <span className="touch-hint">Tap to open</span>
          <span className="mouse-hint">Open invitation</span>
        </span>
      </span>
    </span>
  );
}

export default function InvitationExperience({
  invitation,
  children,
}: {
  invitation: ReactNode;
  children: ReactNode;
}) {
  const [stage, setStage] = useState<Stage>("closed");
  const replaying = useRef(false);
  const cover = useRef<HTMLButtonElement>(null);
  const card = useRef<HTMLElement>(null);

  // Focusing the revealed invitation keeps keyboard and screen reader navigation
  // at the top of the letter, even after a replay from the bottom of the page.
  useEffect(() => {
    if (stage === "open") card.current?.focus({ preventScroll: true });
    if (stage === "closed") {
      window.scrollTo({ top: 0, behavior: "instant" });
      if (replaying.current) cover.current?.focus({ preventScroll: true });
    }
  }, [stage]);

  function open() {
    if (stage === "opening" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStage("open");
    } else {
      setStage("opening");
    }
  }

  function replay() {
    replaying.current = true;
    if (window.location.hash) {
      window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    }
    setStage("closed");
  }

  return (
    <main data-stage={stage}>
      <section className="scene" aria-label="Wedding invitation">
        {stage !== "open" && <div className="liner" aria-hidden="true" />}
        <article className="invitation" tabIndex={-1} ref={card} aria-labelledby="couple">
          <div className="wording">{invitation}</div>
          {stage !== "open" && (
            <div className="ribbon" aria-hidden="true">
              <div className="bow-left" />
              <div className="bow-right" />
            </div>
          )}
        </article>
        {stage !== "open" && (
          <button
            ref={cover}
            className="cover"
            type="button"
            aria-label={stage === "closed" ? `Open wedding invitation for ${coupleName}` : "Skip opening animation"}
            onClick={open}
            onKeyDown={(e) => {
              if (e.key === "Escape" && stage === "opening") setStage("open");
            }}
            onAnimationEnd={(e) => {
              if (e.target === e.currentTarget && e.animationName === "unseal") setStage("open");
            }}
          >
            <Envelope />
          </button>
        )}
      </section>

      <div className="details">
        {children}
        <footer>
          <p className="caps">With love</p>
          <p className="signature script"><ScriptText text={coupleName} /></p>
          <button className="replay text-link" type="button" onClick={replay}>
            <svg viewBox="0 0 24 24" className="icon" aria-hidden="true">
              <path d="M4 10a8 8 0 1 1 .8 6M4 4v6h6" />
            </svg>
            Replay invitation
          </button>
        </footer>
      </div>
    </main>
  );
}
