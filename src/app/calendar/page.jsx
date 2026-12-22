"use client";

import { createRecordId } from "@/components/createRecordId";
import { readPortalSession } from "@/auth/portalAuth";
import { isWebmasterSession } from "@/components/siteSession";
import { useSiteSession } from "@/components/useSiteSession";
import { useRef, useState } from "react";
import Link from "next/link";
import { CalendarDays, Clock, Download, GraduationCap, List, MapPin, Plus, Printer, X } from "lucide-react";
import { externalUrl, getStoredContent, useStoredContent } from "@/components/useStoredContent";
import "./calendar.css";

const storageKey = "acm_academic_events";
const firstMonth = new Date(2026, 9, 1);
const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const categories = {
  exam: "Exams & Tests",
  workshop: "ACM Workshops",
  hackathon: "Hackathons & Contests",
  seminar: "Seminars",
  deadline: "Project Submissions",
  holiday: "College Holidays",
};

function dateKey(date) {
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map((part, index) => String(part).padStart(index ? 2 : 4, "0"))
    .join("-");
}

function parseDate(value) {
  return new Date(`${value}T00:00:00`);
}

function normalizeEvent(event, type, index) {
  const startDate = event.startDate || event.date;
  if (typeof startDate !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(startDate) || Number.isNaN(parseDate(startDate).getTime())) return null;

  return {
    ...event,
    id: event.id ?? `${type}-${index}`,
    source: type,
    title: event.title || event.name || "Chapter Activity",
    category: ({ chapter: "hackathon", milestone: "deadline" })[event.category] || event.category || "hackathon",
    startDate,
    endDate: /^\d{4}-\d{2}-\d{2}$/.test(event.endDate) && !Number.isNaN(parseDate(event.endDate).getTime()) && event.endDate >= startDate ? event.endDate : startDate,
    description: event.description || event.desc,
    organizer: event.organizer || event.uploadedBy || "ICEM ACM Student Chapter",
  };
}

function calendarDate(value) {
  return value.replaceAll("-", "");
}

function dayAfter(value) {
  const date = parseDate(value);
  date.setDate(date.getDate() + 1);
  return calendarDate(dateKey(date));
}

function escapeIcs(value = "") {
  return String(value).replaceAll("\\", "\\\\").replace(/\r?\n|\r/g, "\\n").replaceAll(",", "\\,").replaceAll(";", "\\;");
}

function downloadCalendar(events, filename) {
  const stamp = new Date().toISOString().replace(/[-:]|\.\d{3}/g, "");
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ICEM ACM//Academic Calendar//EN"];
  for (const event of events) {
    lines.push(
      "BEGIN:VEVENT",
      `UID:${encodeURIComponent(event.source + "-" + event.id)}@acm.indiraicem.ac.in`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${calendarDate(event.startDate)}`,
      `DTEND;VALUE=DATE:${dayAfter(event.endDate)}`,
      `SUMMARY:${escapeIcs(event.title)}`,
      `LOCATION:${escapeIcs(event.venue)}`,
      `DESCRIPTION:${escapeIcs([event.time, event.description].filter(Boolean).join("\n"))}`,
      "END:VEVENT",
    );
  }
  const url = URL.createObjectURL(new Blob([[...lines, "END:VCALENDAR", ""].join("\r\n")], { type: "text/calendar;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function googleCalendarUrl(event) {
  const query = new URLSearchParams({
    action: "TEMPLATE",
    text: event.title,
    dates: `${calendarDate(event.startDate)}/${dayAfter(event.endDate)}`,
    details: [event.time, event.description].filter(Boolean).join("\n"),
    location: event.venue || "",
  });
  return `https://calendar.google.com/calendar/render?${query}`;
}

export default function CalendarPage() {
  const isPublisher = isWebmasterSession(useSiteSession());
  const [month, setMonth] = useState(firstMonth);
  const [view, setView] = useState("grid");
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [detail, setDetail] = useState(null);
  const [formDate, setFormDate] = useState("");
  const [savedEvents, setSavedEvents] = useState(null);
  const [feedback, setFeedback] = useState("");
  const addDialog = useRef(null);
  const detailDialog = useRef(null);
  const savingEvent = useRef(false);
  const localEvents = useStoredContent(storageKey);
  const chapterEvents = useStoredContent("acm_custom_events");

  const events = [
    ...(savedEvents ?? localEvents).map((event, index) => normalizeEvent(event, "calendar", index)),
    ...chapterEvents.map((event, index) => normalizeEvent(event, "chapter", index)),
  ].filter(Boolean);

  const search = query.trim().toLowerCase();
  const filtered = events
    .filter((event) => (category === "all" || event.category === category)
      && [event.title, event.venue, event.description].some((value) => String(value ?? "").toLowerCase().includes(search)))
    .sort((a, b) => a.startDate.localeCompare(b.startDate));

  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const monthLabel = month.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  const firstWeekday = new Date(year, monthIndex, 1).getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const days = Array.from({ length: Math.ceil((firstWeekday + daysInMonth) / 7) * 7 }, (_, index) => new Date(year, monthIndex, index + 1 - firstWeekday));
  const monthStart = dateKey(new Date(year, monthIndex, 1));
  const monthEnd = dateKey(new Date(year, monthIndex + 1, 0));
  const agenda = filtered.filter((event) => event.startDate <= monthEnd && event.endDate >= monthStart);
  const detailLink = detail && externalUrl(detail.regLink || detail.registrationLink || detail.link);

  function openAdd(date = monthStart) {
    if (!isPublisher) return;
    setFormDate(date);
    setFeedback("");
    addDialog.current.querySelector("form").reset();
    addDialog.current.showModal();
  }

  function openDetail(event) {
    setDetail(event);
    setFeedback("");
    detailDialog.current.showModal();
  }

  async function saveList(change) {
    if (savingEvent.current) return false;
    savingEvent.current = true;
    try {
      if (!isWebmasterSession(await readPortalSession())) {
        setFeedback("Only the chapter webmaster can change calendar entries.");
        return false;
      }
      const list = change(getStoredContent(storageKey));
      window.localStorage.setItem(storageKey, JSON.stringify(list));
      setSavedEvents(list);
      return true;
    } catch {
      setFeedback("The calendar could not save this change in your browser.");
      return false;
    } finally {
      savingEvent.current = false;
    }
  }

  async function addEvent(event) {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    fields.title = fields.title.trim();
    if (!fields.title) {
      setFeedback("Enter an event title.");
      return;
    }
    if (fields.endDate && fields.endDate < fields.startDate) {
      setFeedback("Choose an end date on or after the start date.");
      return;
    }
    if (await saveList((items) => [...items, { ...fields, id: createRecordId() }])) {
      const date = parseDate(fields.startDate);
      setMonth(new Date(date.getFullYear(), date.getMonth(), 1));
      addDialog.current?.close();
    }
  }

  async function deleteEvent() {
    const id = detail.id;
    if (await saveList((items) => items.filter((event, index) => (event.id ?? `calendar-${index}`) !== id))) {
      detailDialog.current?.close();
    }
  }

  return (
    <div className="calendar-page">
      <section className="page-header calendar-hero">
        <div className="wrap">
          <div className="breadcrumb"><Link href="/">Home</Link> / <Link href="/events/">Events</Link> / Academic Calendar</div>
          <span className="eyebrow">Official Department Schedule</span>
          <h1>Academic Calendar 2026–27</h1>
          <p>Browse chapter activities, university exams, academic deadlines, and college holidays.</p>
          <div className="header-hero-bar">
            <div className="cal-hero-badges">
              <span className="cal-badge"><GraduationCap size={16} /> Odd Semester: Jul–Dec 2026</span>
              <span className="cal-badge">SPPU Affiliated</span>
              <span className="cal-badge">ICEM ACM Student Chapter</span>
            </div>
            <div className="cal-hero-actions">
              {isPublisher && <button type="button" className="btn btn-coral" onClick={() => openAdd()}><Plus size={15} /> Add Event</button>}
              <button type="button" className="btn btn-outline" onClick={() => window.print()}><Printer size={15} /> Print Schedule</button>
              <button type="button" className="btn btn-outline" onClick={() => downloadCalendar(filtered, "icem-academic-calendar.ics")}><Download size={15} /> Export (.ics)</button>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap calendar-workspace" aria-label="Calendar">
        <div className="cal-control-bar">
          <div className="cal-nav-group">
            <button type="button" className="cal-nav-btn" onClick={() => setMonth(new Date(year, monthIndex - 1, 1))} aria-label="Previous month">◀</button>
            <h2 className="cal-month-display" aria-live="polite">{monthLabel}</h2>
            <button type="button" className="cal-nav-btn" onClick={() => setMonth(new Date(year, monthIndex + 1, 1))} aria-label="Next month">▶</button>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => setMonth(new Date())}>Today</button>
          </div>
          <div className="cal-actions">
            <div className="cal-view-toggle" role="group" aria-label="Calendar view">
              <button type="button" className="btn btn-sm" aria-pressed={view === "grid"} onClick={() => setView("grid")}><CalendarDays size={14} /> Month View</button>
              <button type="button" className="btn btn-sm" aria-pressed={view === "agenda"} onClick={() => setView("agenda")}><List size={14} /> Agenda View</button>
            </div>
            {isPublisher && <button type="button" className="btn btn-blue btn-sm" onClick={() => openAdd()}><Plus size={15} /> Add Important Date</button>}
          </div>
        </div>

        <div className="filter-pills-wrap">
          <div className="filter-pills" role="group" aria-label="Event categories">
            {Object.entries({ all: "All Milestones", ...categories }).map(([value, label]) => (
              <button key={value} className={`pill-filter${category === value ? " active" : ""}`} type="button" aria-pressed={category === value} onClick={() => setCategory(value)}>{label}</button>
            ))}
          </div>
          <input className="cal-search-input" type="search" aria-label="Search calendar events" placeholder="Search event, exam, venue…" value={query} onChange={(event) => setQuery(event.target.value)} />
        </div>

        {view === "grid" ? (
          <div className="cal-grid-card" tabIndex={0} aria-label={monthLabel}>
            <div className="cal-weekdays" aria-hidden="true">
              {weekdays.map((day) => <div className="cal-weekday" key={day}>{day}</div>)}
            </div>
            <div className="cal-days-grid">
              {days.map((date) => {
                const key = dateKey(date);
                const dayEvents = filtered.filter((event) => event.startDate <= key && event.endDate >= key);
                return (
                  <div key={key} className={`cal-day-cell${date.getMonth() !== monthIndex ? " other-month" : ""}${key === dateKey(new Date()) ? " today" : ""}`}>
                    <div className="cal-day-header">
                      {isPublisher ? (
                        <>
                          <button type="button" className="cal-day-num" aria-label={`Add event for ${date.toDateString()}`} onClick={() => openAdd(key)}>{date.getDate()}</button>
                          <span className="cal-add-chip" aria-hidden="true"><Plus size={13} /></span>
                        </>
                      ) : <span className="cal-day-num">{date.getDate()}</span>}
                    </div>
                    <div className="cal-events-list">
                      {dayEvents.map((event) => (
                        <button type="button" key={event.source + event.id} className={`cal-event-pill pill-${event.category}`} onClick={() => openDetail(event)} title={event.title} aria-label={event.title}>{event.title}</button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="agenda-view active">
            <h3 className="agenda-group-title"><CalendarDays size={16} /> {monthLabel}</h3>
            <div className="agenda-cards">
              {agenda.map((event) => {
                const date = parseDate(event.startDate);
                return (
                  <article className="agenda-card" key={event.source + event.id}>
                    <div className="agenda-left">
                      <div className="agenda-date-box">
                        <div className="agenda-month">{date.toLocaleDateString("en-US", { month: "short" })}</div>
                        <div className="agenda-day">{date.getDate()}</div>
                      </div>
                      <div className="agenda-info">
                        <h3>{event.title}</h3>
                        <div className="agenda-meta">
                          {event.time && <span><Clock size={14} /> {event.time}</span>}
                          {event.venue && <span><MapPin size={14} /> {event.venue}</span>}
                        </div>
                      </div>
                    </div>
                    <div className="agenda-right">
                      <span className={`tag-badge ${event.category}`}>{categories[event.category] || "Event"}</span>
                      <button type="button" className="btn btn-outline btn-sm" onClick={() => openDetail(event)}>Details</button>
                    </div>
                  </article>
                );
              })}
              {!agenda.length && <p className="chapter-empty">No matching events this month.</p>}
            </div>
          </div>
        )}
      </section>

      {isPublisher && (
        <dialog className="cal-dialog modal-card" aria-labelledby="add-event-title" ref={addDialog}>
          <div className="modal-head">
            <h2 id="add-event-title">Add an Event to the Calendar</h2>
            <button type="button" aria-label="Close" className="modal-close-btn" onClick={() => addDialog.current.close()}><X size={19} /></button>
          </div>
          <form onSubmit={addEvent}>
            <div className="modal-body">
              <div className="form-group"><label htmlFor="event-title">Event / Milestone Title</label><input id="event-title" name="title" required /></div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="event-category">Category</label>
                  <select id="event-category" name="category">{Object.entries(categories).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select>
                </div>
                <div className="form-group">
                  <label htmlFor="event-priority">Priority Level</label>
                  <select id="event-priority" name="priority"><option value="normal">Normal</option><option value="important">Important</option><option value="critical">Critical / Mandatory</option></select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group"><label htmlFor="event-start">Start Date</label><input id="event-start" name="startDate" type="date" value={formDate} onChange={(event) => setFormDate(event.target.value)} required /></div>
                <div className="form-group"><label htmlFor="event-end">End Date (optional)</label><input id="event-end" name="endDate" type="date" min={formDate || undefined} /></div>
              </div>
              <div className="form-row">
                <div className="form-group"><label htmlFor="event-time">Time / Duration</label><input id="event-time" name="time" /></div>
                <div className="form-group"><label htmlFor="event-venue">Venue / Location</label><input id="event-venue" name="venue" /></div>
              </div>
              <div className="form-group"><label htmlFor="event-organizer">Organizing Body / Desk</label><input id="event-organizer" name="organizer" defaultValue="ICEM ACM Chapter" /></div>
              <div className="form-group"><label htmlFor="event-description">Description &amp; Instructions</label><textarea id="event-description" name="description" rows={3} /></div>
              {feedback && <p role="alert">{feedback}</p>}
            </div>
            <div className="modal-foot">
              <button type="button" className="btn btn-outline" onClick={() => addDialog.current.close()}>Cancel</button>
              <button type="submit" className="btn btn-coral">Save to Academic Calendar</button>
            </div>
          </form>
        </dialog>
      )}

      <dialog className="cal-dialog modal-card" aria-labelledby="calendar-event-details" ref={detailDialog}>
        {detail && (
          <>
            <div className="modal-head">
              <div>
                <span className={`tag-badge ${detail.category}`}>{detail.badge || categories[detail.category] || "Event"}</span>
                <h2 id="calendar-event-details">{detail.title}</h2>
              </div>
              <button type="button" aria-label="Close" className="modal-close-btn" onClick={() => detailDialog.current.close()}><X size={19} /></button>
            </div>
            <div className="modal-body">
              <dl className="cal-detail-meta">
                <div><dt>Date</dt><dd>{detail.startDate}{detail.endDate !== detail.startDate && ` to ${detail.endDate}`}</dd></div>
                {detail.time && <div><dt>Time</dt><dd>{detail.time}</dd></div>}
                {detail.venue && <div><dt>Venue</dt><dd>{detail.venue}</dd></div>}
                <div><dt>Desk</dt><dd>{detail.organizer}</dd></div>
                {detail.priority && detail.priority !== "normal" && <div><dt>Priority</dt><dd>{detail.priority}</dd></div>}
              </dl>
              <p>{detail.description}</p>
              {feedback && <p role="alert">{feedback}</p>}
            </div>
            <div className="modal-foot">
              {detail.link === "/events" && <Link href="/events/" className="btn btn-blue btn-sm">Chapter Events</Link>}
              {detailLink && <a href={detailLink} className="btn btn-blue btn-sm" target="_blank" rel="noopener noreferrer">Event Details</a>}
              <a href={googleCalendarUrl(detail)} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">Add to Google Calendar</a>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => downloadCalendar([detail], "icem-event.ics")}>Download .ics</button>
              {isPublisher && detail.source === "calendar" && <button type="button" className="btn btn-outline btn-sm cal-delete" onClick={deleteEvent}>Delete</button>}
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}
