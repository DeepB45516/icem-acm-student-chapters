import Link from "next/link";
import { UpcomingEvents, CompletedEvents } from "@/components/ChapterEvents";

export const metadata = { title: "Events | ICEM ACM Student Chapter" };

export default function EventsPage() {
  return (
    <>
      <section className="page-header">
        <div className="wrap">
          <div className="breadcrumb"><Link href="/">Home</Link> / Events</div>
          <span className="eyebrow">Workshops · Seminars · Hackathons · Competitions</span>
          <h1>Chapter Activities &amp; Schedule</h1>
          <p>Every chapter event falls into one of four tracks — hands-on workshops, expert seminars, competitive hackathons, or coding competitions. Browse what's coming up and what we've already run this year.</p>

          <div style={{ marginTop: "22px", display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" }}>
            <Link href="/calendar/" className="btn btn-coral"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "6px", verticalAlign: "-2px" }}><rect width="18" height="18" x="3" y="4" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>View Full Academic Calendar (2026–27) →</Link>
            <a href="#upcoming" className="btn btn-outline" style={{ background: "rgba(255,255,255,0.12)", color: "#fff", borderColor: "rgba(255,255,255,0.25)" }}>Browse Event Cards ↓</a>
          </div>
        </div>
      </section>
      <section className="section" id="upcoming">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">What's coming up</span>
            <h2>Upcoming Activities</h2>
          </div>
          <UpcomingEvents />
        </div>
      </section>
      <section className="section section-alt" id="completed">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Chapter history</span>
            <h2>Completed Activities</h2>
          </div>
          <CompletedEvents />
          <div id="completedActivitiesFooterWrap" style={{ marginTop: "34px" }}>
            <Link href="/achievements/" className="btn btn-blue btn-sm">See Photos &amp; Reports from These Events →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
