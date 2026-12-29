import { coupleName, eventDate, eventTime, wedding, type Venue } from "@/data/wedding";
import InvitationExperience from "@/components/InvitationExperience";
import { Heading, HeartRule, Icon } from "@/components/Ornaments";
import { Countdown, Gallery, RSVP } from "@/components/GuestFeatures";
import DateReveal from "@/components/DateReveal";

function Introduction() {
  const { bride, groom, brideParents, groomParents } = wedding.couple;
  return (
    <header className="hero">
      <div className="sky" aria-hidden="true" />
      <div className="wording">
        <p>We’re getting married!</p>
        <HeartRule />
        <h1 className="script" id="couple" aria-label={coupleName}>
          <span>{bride}</span>
          {brideParents && <small>Daughter of {brideParents}</small>}
          <span className="join">&amp;</span>
          <span>{groom}</span>
          {groomParents && <small>Son of {groomParents}</small>}
        </h1>
        <a className="scroll" href="#welcome">Scroll <Icon name="down" /></a>
      </div>
      <div className="chiffon" aria-hidden="true" />
    </header>
  );
}

function Address({ venue }: { venue: Venue }) {
  return (
    <>
      <h3>{venue.name}</h3>
      <p>{venue.district}, {venue.city}, {wedding.country}</p>
      {venue.embedUrl && (
        <iframe className="map" title={`Map of ${venue.district}, ${venue.city}`}
          src={venue.embedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      )}
      <a className="text-link" href={venue.mapUrl} target="_blank" rel="noopener noreferrer">
        <Icon name="pin" /> Open in Google Maps
      </a>
    </>
  );
}

function Schedule() {
  const day = eventDate(wedding.ceremony.startsAt);
  const weddingDay = wedding.events.filter(event => eventDate(event.startsAt) === day);
  const earlier = wedding.events.filter(event => eventDate(event.startsAt) !== day);
  return (
    <>
      <section>
        <Heading icon="clock">Program Timeline</Heading>
        <p className="day">{day}</p>
        <ol className="timeline">
          {weddingDay.map(event => (
            <li key={event.id}>
              <time dateTime={event.startsAt}>{eventTime(event.startsAt)}</time>
              <div>
                <h3>{event.name}</h3>
                <p>{event.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section>
        <Heading icon="pin">Venue</Heading>
        <Address venue={wedding.ceremony.venue} />
      </section>
      <section>
        <Heading icon="menu">Menu</Heading>
        <p>{wedding.menu}</p>
      </section>
      <section>
        <Heading icon="shirt">Dress Code</Heading>
        <dl>
          {wedding.events.map(event => (
            <div key={event.id}>
              <dt>{event.name}</dt>
              <dd>{event.dressCode}</dd>
            </div>
          ))}
        </dl>
      </section>
      {earlier.length > 0 && (
        <section>
          <Heading icon="party">Pre-Wedding Events</Heading>
          {earlier.map(event => (
            <div className="pre-wedding" key={event.id}>
              <p className="day">{eventDate(event.startsAt)}</p>
              <h3>{event.name}</h3>
              <time dateTime={event.startsAt}>{eventTime(event.startsAt)}</time>
              <p>{event.description}</p>
              <Address venue={event.venue} />
            </div>
          ))}
        </section>
      )}
    </>
  );
}

export default function Home() {
  return (
    <InvitationExperience>
      <div className="vines" aria-hidden="true" />
      <div className="vines mirrored" aria-hidden="true" />
      <Introduction />
      <div className="details">
        <div id="welcome">
          <HeartRule />
          <p>{wedding.welcome}</p>
          <HeartRule />
        </div>
        <DateReveal />
        <Gallery />
        <Countdown />
        <Schedule />
        <section>
          <Heading icon="car">Transportation</Heading>
          <p>{wedding.travel}</p>
        </section>
        <section>
          <Heading icon="hotel">Accommodation</Heading>
          <p>{wedding.stay}</p>
        </section>
        <section>
          <Heading icon="gift">Gifts</Heading>
          <p>{wedding.gifts}</p>
        </section>
        <RSVP />
      </div>
    </InvitationExperience>
  );
}
