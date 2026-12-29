const paths = {
  clock: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 6v6l4 2",
  calendar: "M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2Zm3-3v6m8-6v6M3 10h18M8 14h1m3 0h1m3 0h1m-9 3h1m3 0h1",
  pin: "M19.5 10c0 5-7.5 12-7.5 12S4.5 15 4.5 10a7.5 7.5 0 0 1 15 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",
  menu: "M4 2v5a3 3 0 0 0 6 0V2M7 2v20M19 22V2c-3 1-4.5 5-4.5 11H19",
  shirt: "M8 3c.75 4 7.25 4 8 0l6 3-2 5-3-1v11H7V10l-3 1-2-5 6-3Z",
  party: "M2 22 7.5 7.5l9 9L2 22Zm3-8 5 5M13 7c2-1-1-4 3-5m1 9c3 0 1-4 5-3m-4-3 2-2m-1 11h2M7 3h1",
  car: "M4 10 6.5 5h11L20 10m-16 0h16l2 3v5H2v-5l2-3Zm1 4h2m10 0h2M5 18v2m14-2v2",
  hotel: "M2 21h20M5 21V4l14-2v19M9 7h1m4 0h1m-6 4h1m4 0h1m-5 10v-6h4v6",
  gift: "M3 8h18v4H3zM5 12v9h14v-9M12 8v13m0-13C1 8 6 0 9 3c2 1 3 5 3 5s1-4 3-5c3-3 8 5-3 5Z",
  mail: "M2 5h20v14H2zM2 5l10 8L22 5M2 19l7-8m13 8-7-8",
  replay: "M4 10a8 8 0 1 1 .8 6M4 4v6h6",
  next: "m9 5 7 7-7 7",
  back: "m15 5-7 7 7 7",
  down: "m5 9 7 7 7-7",
  mute: "M3 9h4l5-5v16l-5-5H3ZM16 10l5 5m-5 0 5-5",
  sound: "M3 9h4l5-5v16l-5-5H3ZM16 8q4 4 0 8m3-11q7 7 0 14",
  close: "m6 6 12 12M6 18 18 6",
};

export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg aria-hidden="true" className="icon" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}

export function HeartRule() {
  return (
    <span className="heart-rule" aria-hidden="true">
      <svg viewBox="0 0 24 22" fill="currentColor">
        <path d="M12 21C10 18 1 13 1 7A6 6 0 0 1 12 4 6 6 0 0 1 23 7C23 13 14 18 12 21Z" />
      </svg>
    </span>
  );
}

export function Heading({ icon, children }: { icon?: keyof typeof paths; children: React.ReactNode }) {
  return (
    <header className="heading">
      {icon && <Icon name={icon} />}
      <h2 className="script">{children}</h2>
      <HeartRule />
    </header>
  );
}
