import Image from "next/image";
import InvitationExperience from "@/components/InvitationExperience";
import ScriptText from "@/components/ScriptText";
import { Flourish, Motif, Rings } from "@/components/Ornaments";
import { wedding, formatDate, type Venue } from "@/data/wedding";

function InvitationCard() {
  const { couple, ceremony } = wedding;

  return (
    <>
      <Rings />
      <p className="intro-line">Together with their families</p>
      <h1 id="couple" className="script">
        {couple.bride}
        <span className="ampersand">&amp;</span>
        {couple.groom}
      </h1>
      <p className="invite-line">invite you to celebrate<br />their wedding</p>
      <Flourish />
      <time dateTime={ceremony.startsAt}>
        {formatDate(ceremony.startsAt, { dateStyle: "long" })}
      </time>
      <p className="caps card-city">{ceremony.venue.city}, {wedding.country}</p>
      <a className="scroll-cue" href="#location" aria-label="View location and celebrations">
        <svg viewBox="0 0 40 24" aria-hidden="true">
          <path d="m8 6 12 9 12-9" fill="none" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      </a>
    </>
  );
}

function MapLink({ venue, compact = false }: { venue: Venue; compact?: boolean }) {
  return (
    <a className={compact ? "location-link" : "text-link"} href={venue.mapUrl}
      target="_blank" rel="noopener noreferrer" aria-label={`View ${venue.name}, ${venue.city} on Google Maps`}>
      <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.9" />
      </svg>
      {compact ? `${venue.name}, ${venue.city}` : "View on Google Maps"}
    </a>
  );
}

function Location() {
  const { portrait, venueIllustration, ceremony } = wedding;
  const { venue } = ceremony;

  return (
    <div className="venue-spread" id="location">
      <div className="portrait-band">
        <figure className="cameo">
          <Image src={portrait.src} alt={portrait.alt} width={600} height={800}
            style={{ objectPosition: portrait.position }} />
        </figure>
      </div>
      <section className="location" aria-labelledby="location-title">
        <h2 id="location-title">Location</h2>
        <h3 className="script"><ScriptText text={venue.name} /></h3>
        <p className="caps">{venue.district} · {venue.city}</p>
        <p className="welcome">
          Join us for the wedding ceremony at {formatDate(ceremony.startsAt, { hour: "numeric", minute: "2-digit", hour12: true })} on{" "}
          {formatDate(ceremony.startsAt, { weekday: "long", day: "numeric", month: "long" })}.
          We’d be honoured to have you with us.
        </p>
        <Image className="sketch" src={venueIllustration} width={1232} height={616} alt="" />
        <MapLink venue={venue} />
      </section>
    </div>
  );
}

function Celebrations() {
  return (
    <section className="celebrations" aria-labelledby="events-title">
      <Flourish />
      <h2 id="events-title">The Celebrations</h2>
      <ol>
        {wedding.events.map((event) => (
          <li key={event.id}>
            <Motif type={event.motif} />
            <h3>{event.name}</h3>
            <time dateTime={event.startsAt}>
              {formatDate(event.startsAt, { day: "numeric", month: "long" })}
              {" · "}
              {formatDate(event.startsAt, { hour: "numeric", minute: "2-digit", hour12: true })}
            </time>
            <MapLink venue={event.venue} compact />
            <p className="dress-code"><em>Attire</em> · {event.dressCode}</p>
          </li>
        ))}
      </ol>
      <a className="text-link" href="/wedding.ics" download>
        <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="5" width="18" height="16" rx="2"/>
          <path d="M3 10h18M8 3v4m8-4v4m-4 6v5m-2.5-2.5h5"/>
        </svg>
        Add to calendar
      </a>
    </section>
  );
}

export default function Home() {
  return (
    <InvitationExperience invitation={<InvitationCard />}>
      <Location />
      <Celebrations />
    </InvitationExperience>
  );
}
