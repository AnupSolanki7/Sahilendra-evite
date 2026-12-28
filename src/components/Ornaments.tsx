import type { Celebration } from "@/data/wedding";

export function Rings() {
  return (
    <svg className="rings" viewBox="0 0 108 75" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.35" fill="none" strokeLinejoin="round">
        <circle cx="41" cy="45" r="23" />
        <circle cx="41" cy="45" r="20" />
        <path d="M48 58a23 23 0 1 0-4-9M51 56a20 20 0 1 0-4-9" />
        <g transform="translate(67 22) rotate(12)">
          <path d="M0 0 -12-11 -7-16 7-16 12-11ZM-12-11H12M-4-11 0 0 4-11 0-16-4-11-7-16M4-11 7-16"/>
        </g>
        <path d="M20 12v12m-6-6h12M34 6v6m-3-3h6M97 46v10m-5-5h10" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function Flourish() {
  return (
    <svg className="flourish" viewBox="0 0 180 34" aria-hidden="true">
      {[false, true].map((mirror) => (
        <g key={String(mirror)} transform={mirror ? "translate(180) scale(-1 1)" : undefined}>
          <path d="M2 17h45c18 0 25-16 14-13-11 3 2 22 22 13C70 9 61 28 70 29c7 1 9-6 1-10" stroke="currentColor" fill="none" />
          <path d="M22 17q12 0 16-9-12 1-16 9m17 0q8 0 11 7-10 0-11-7" fill="currentColor" />
          <circle cx="44" cy="9" r="1.6" fill="currentColor" />
        </g>
      ))}
      <path d="M90 9Q90 16 97 17Q90 18 90 25Q90 18 83 17Q90 16 90 9" fill="currentColor" />
    </svg>
  );
}

export function Motif({ type }: { type: Celebration["motif"] }) {
  return (
    <svg className="motif" viewBox="0 0 90 80" fill="none" stroke="currentColor"
      strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {type === "haldi" && (
        <>
          <path d="M13 37h64M16 41h58c-5 29-53 29-58 0ZM34 62l-4 5h30l-4-5M18 46h54" />
          <path d="M24 53q3-9 7 0t7 0t7 0t7 0t7 0t7 0M22 37c8-1 15-12 24-11 8 0 16 10 22 11M36 35l7-4 5 1" />
          <path d="M51 27C54 15 65 12 78 9c-3 13-10 22-21 21M55 27l17-13M28 32C17 30 13 18 13 18c13 1 20 6 21 10" />
          <path d="M39 8v10m-5-5h10M25 9v4m-2-2h4" />
        </>
      )}
      {type === "fire" && (
        <>
          <path d="M12 44h66v5H12zM17 49l8 17h40l8-17M21 66h48v4H21zM22 59h46M25 50l5 8 5-8 5 8 5-8 5 8 5-8 5 8 5-8" />
          <path d="M33 44C17 35 34 24 32 17c6 2 9 9 7 14C51 19 40 13 47 5c0 13 19 13 9 29 6-3 8-10 8-10s9 13-6 20" />
          <path d="M41 44c-5-8 6-9 6-16 1 7 10 10 4 16M17 22v10m-5-5h10M70 8v10m-5-5h10" />
        </>
      )}
      {type === "garlands" && (
        <>
          <path d="M17 12c-1 35 11 47 28 52 17-5 29-17 28-52M23 12c-1 32 9 41 22 45 13-4 23-13 22-45M45 7v16m-8-8h16M45 65v9m-4-2 4-7 4 7" />
          {[false, true].map((mirror) => (
            <g key={String(mirror)} transform={mirror ? "translate(90) scale(-1 1)" : undefined}>
              {[ [20, 17], [21, 29], [25, 42], [33, 53], [45, 60] ].map(([x, y], index) =>
                mirror && index === 4 ? null : (
                  <g key={x} transform={`translate(${x} ${y})`}>
                    <path fill="var(--paper)" d="M-3-3Q0-9 3-3Q10 1 4 3Q2 9 0 5Q-6 8-4 3Q-10-1-3-3Z" />
                    <circle r="1" />
                  </g>
                )
              )}
            </g>
          ))}
        </>
      )}
    </svg>
  );
}
