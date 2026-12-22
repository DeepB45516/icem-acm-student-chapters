"use client";

import { useEffect, useRef, useState } from "react";
import { CalendarDays, Check, MapPin } from "lucide-react";
import { asset } from "./siteAssets";
import { contentImage, externalUrl, useStoredContent } from "./useStoredContent";

const eventImages = ["icem-acm-hero-coding.png", "icem-acm-lab-session.png", "icem-campus-building.png"];

export function UpcomingEvents({ home = false }) {
  const entries = useStoredContent("acm_custom_events");
  const [confirmed, setConfirmed] = useState({});
  const [message, setMessage] = useState("");
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  function handleRsvp(id, title) {
    setConfirmed((previous) => ({ ...previous, [id]: true }));
    setMessage(`RSVP Confirmed for ${title}! See you at the session.`);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(""), 3500);
  }

  if (!entries.length) {
    return <div className="chapter-empty"><h3>No upcoming events have been posted.</h3></div>;
  }

  return (
    <>
      <div className="events-grid">
        {entries.map((event, index) => {
          const id = event.id ?? index;
          const title = event.title || event.name || "Chapter Activity";
          const tag = event.tag || event.activityType || event.categoryName || "Activity";
          const image = contentImage(event.image) || asset(eventImages[index % eventImages.length]);
          const registration = externalUrl(event.regLink || event.registrationLink);
          return (
            <article className="event-card" key={id}>
              <div className="event-photo">
                <img src={image} alt="" loading="lazy" />
                <span>{tag}</span>
              </div>
              <div className="event-body">
                <div className="event-date"><CalendarDays size={15} aria-hidden="true" /> {event.date || "To be announced"}</div>
                <h3>{title}</h3>
                <p>{event.desc || event.description}</p>
                {event.venue && <p className="event-venue"><MapPin size={15} aria-hidden="true" /> {event.venue}</p>}
                <div className="tag-row"><span className="tag coral">{tag}</span></div>
                {(home || registration) && (
                  <div className="event-action">
                    {registration ? (
                      <a href={registration} target="_blank" rel="noopener noreferrer" className="btn btn-coral">Register Now</a>
                    ) : (
                      <button type="button" className="btn btn-outline" disabled={confirmed[id]} onClick={() => handleRsvp(id, title)}>
                        {confirmed[id] ? <><Check size={15} /> RSVP Confirmed</> : "RSVP / Register Free"}
                      </button>
                    )}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
      <div className={`toast${message ? " show" : ""}`} role="status" aria-live="polite">
        {message && <><Check aria-hidden="true" /> <span>{message}</span></>}
      </div>
    </>
  );
}

export function CompletedEvents() {
  const entries = useStoredContent("acm_custom_completed");
  if (!entries.length) {
    return <div className="chapter-empty"><h3>No completed activities have been posted.</h3></div>;
  }

  return (
    <div className="timeline">
      {entries.map((event, index) => (
        <article className="timeline-item" key={event.id ?? index}>
          <div className="timeline-date">{event.date}</div>
          <h3>{event.title || event.name}</h3>
          <p>{event.desc || event.description}</p>
          <div className="tag-row">
            <span className="tag">{event.tag || event.activityType || "Completed activity"}</span>
            {event.venue && <span className="tag green">{event.venue}</span>}
          </div>
        </article>
      ))}
    </div>
  );
}
