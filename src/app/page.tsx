import { Fragment } from "react";
import { coupleName, eventDate, eventTime, formatDate, preWeddingTime, wedding, type Venue } from "@/data/wedding";
import InvitationExperience from "@/components/InvitationExperience";
import { Heading, HeartRule, Icon } from "@/components/Ornaments";
import { Countdown, DressCodeGuide, Gallery, RSVP } from "@/components/GuestFeatures";
import DateReveal from "@/components/DateReveal";

function Introduction() {
  const { groom, bride } = wedding.couple;
  return (
    <header className="hero">
      <div className="sky" aria-hidden="true" />
      <div className="wording">
        <p>{wedding.invocation}<br />We’re getting married!</p>
        <HeartRule />
        <h1 className="script" id="couple" aria-label={coupleName}>
          <span>{groom.name}</span>
          <span className="join">&amp;</span>
          <span>{bride.name}</span>
        </h1>
        <a className="scroll" href="#welcome">Scroll to celebrate with us. <Icon name="down" /></a>
      </div>
      <div className="chiffon" aria-hidden="true" />
    </header>
  );
}

function Address({ venue }: { venue: Venue }) {
  return (
    <>
      <h3>{venue.name}</h3>
      <p>{venue.address}</p>
      {venue.embedUrl && (
        <div className="map-frame">
          <iframe className="map" title={`Map of ${venue.name}, ${venue.city}`}
            src={venue.embedUrl} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" />
        </div>
      )}
      <a className="gold-button map-link" href={venue.mapUrl} target="_blank" rel="noopener noreferrer">
        <Icon name="pin" /> Open in Google Maps
      </a>
    </>
  );
}

function Schedule() {
  const days = Map.groupBy(wedding.events, event => eventDate(event.startsAt));
  return (
    <>
      <section>
        <Heading icon="clock">Program Timeline</Heading>
        {Array.from(days, ([day, events]) => (
          <Fragment key={day}>
            <p className="day">{day}</p>
            <ol className="timeline">
              {events.map(event => (
                <li key={event.id}>
                  <time dateTime={event.startsAt}>
                    {event.timeLabel ?? eventTime(event.startsAt)}
                    {event.onwards && <><br />onwards</>}
                  </time>
                  <div>
                    <h3>{event.name}</h3>
                    <p>{event.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Fragment>
        ))}
      </section>
      <section>
        <Heading icon="pin">Venue</Heading>
        <Address venue={wedding.arrival.venue} />
      </section>
      <section>
        <Heading icon="menu">Menu</Heading>
        <p>{wedding.menu}</p>
      </section>
      <section>
        <Heading icon="shirt">Dress Code</Heading>
        <dl>
          {wedding.preWedding.map(event => (
            <div key={event.id}>
              <dt>{event.name} — {event.theme}</dt>
              <dd>{event.dressCode}</dd>
            </div>
          ))}
        </dl>
        <DressCodeGuide />
      </section>
      <section>
        <Heading icon="party">Pre-Wedding Events</Heading>
        {wedding.preWedding.map(event => (
          <div className="pre-wedding" key={event.id}>
            <h3 className="day">{event.name}</h3>
            <div className="event-sides">
              {event.dates.map(({ side, startsAt, locationLabel }) => (
                <div key={side}>
                  <h4>{side}’s Side</h4>
                  <time dateTime={startsAt}>
                    {formatDate(startsAt, { weekday: "long" })}<br />
                    {formatDate(startsAt, { dateStyle: "long" })}<br />
                    {preWeddingTime(startsAt)}
                  </time>
                  <em>{locationLabel}</em>
                </div>
              ))}
            </div>
            <p>{event.description}</p>
          </div>
        ))}
      </section>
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
          {[wedding.couple.groom, wedding.couple.bride].map(person => (
            <Fragment key={person.fullName}>
              <p>
                <strong>{person.fullName}</strong><br />
                {person.parents}<br />
                {person.hometown}
              </p>
              <p>{person.blessing}</p>
            </Fragment>
          ))}
          <HeartRule />
        </div>
        <DateReveal />
        <Gallery />
        <Countdown />
        <Schedule />
        <RSVP />
      </div>
    </InvitationExperience>
  );
}
