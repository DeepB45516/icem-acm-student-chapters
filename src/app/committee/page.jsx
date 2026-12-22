import Link from "next/link";
import DashboardLink from "@/components/DashboardLink";

export const metadata = { title: "Committee | ICEM ACM Student Chapter" };

export default function CommitteePage() {
  return (
    <>
      <section className="page-header">
        <div className="wrap">
          <div className="breadcrumb"><Link href="/">Home</Link> / Committee</div>
          <span className="eyebrow">2026–27 Chapter Year</span>
          <h1>Executive Committee &amp; Members</h1>
          <p>Our chapter runs on a student-elected Executive Committee, guided by a Faculty Sponsor and Chapter Coordinator from the Department of AI &amp; Data Science.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Faculty guidance</span>
            <h2>Faculty Sponsor &amp; Coordinator</h2>
          </div>
          <div className="team-grid">
            <div className="team-card" style={{ borderTop: "3px solid var(--ink)" }}>
              <div className="team-avatar" style={{ background: "linear-gradient(135deg,#e0e7ff,#c7d2fe)", color: "var(--blue)" }}>MT</div>
              <h3>Dr. Manjusha Tatiya</h3>
              <div className="team-role" style={{ color: "var(--blue)" }}>Head of Department &amp; Faculty Sponsor</div>
              <p className="team-bio">Head of Department, AI &amp; Data Science. Provides institutional oversight, academic alignment, and final sign-off on chapter activities.</p>
            </div>
            <div className="team-card" style={{ borderTop: "3px solid var(--ink)" }}>
              <div className="team-avatar" style={{ background: "linear-gradient(135deg,#e0e7ff,#c7d2fe)", color: "var(--blue)" }}>SB</div>
              <h3>Dr. S. D. Babar</h3>
              <div className="team-role" style={{ color: "var(--blue)" }}>ACM Student Chapter Coordinator &amp; Financer</div>
              <p className="team-bio">Coordinates day-to-day faculty oversight, chapter finances, and serves as the primary liaison between the chapter and ACM.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section section-alt">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Student leadership</span>
            <h2>Executive Committee</h2>
          </div>
          <div className="team-grid">
            <div className="team-card" style={{ borderTop: "3px solid var(--coral)" }}>
              <div className="team-avatar" style={{ color: "var(--coral)" }}>PS</div>
              <h3>Parth Sawant</h3>
              <div className="team-role">Chair</div>
              <p className="team-bio">Leads chapter vision, executive operations, and inter-collegiate technical symposiums.</p>
            </div>
            <div className="team-card" style={{ borderTop: "3px solid var(--blue)" }}>
              <div className="team-avatar" style={{ color: "var(--blue)" }}>SM</div>
              <h3>Samruddhi Morde</h3>
              <div className="team-role" style={{ color: "var(--blue)" }}>Vice Chair</div>
              <p className="team-bio">Coordinates day-to-day chapter initiatives, community outreach, and event scheduling.</p>
            </div>
            <div className="team-card">
              <div className="team-avatar">AT</div>
              <h3>Aaditya Topare</h3>
              <div className="team-role">Secretary</div>
              <p className="team-bio">Manages official communications, event proceedings, meeting minutes, and chapter records.</p>
            </div>
            <div className="team-card">
              <div className="team-avatar">BD</div>
              <h3>Biswas Deep</h3>
              <div className="team-role">Web-Master</div>
              <p className="team-bio">Directs web development, registration portals, GitHub repositories, and tech infrastructure.</p>
            </div>
            <div className="team-card">
              <div className="team-avatar">SK</div>
              <h3>Shridhar Kumbhar</h3>
              <div className="team-role">Treasurer</div>
              <p className="team-bio">Manages chapter budgeting, financial allocation, sponsorships, and hackathon prize funds.</p>
            </div>
            <div className="team-card">
              <div className="team-avatar">KU</div>
              <h3>Khushi Umathe</h3>
              <div className="team-role">Membership Chair</div>
              <p className="team-bio">Spearheads student onboarding, membership growth, student relations, and inclusive engagement.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="section-head" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "16px" }}>
            <div>
              <span className="eyebrow">General body</span>
              <h2>ACM Student Members</h2>
              <p style={{ color: "var(--muted)", fontSize: "14.5px", marginTop: "4px" }}>Open to every enrolled student of the Department of AI &amp; Data Science, across all years.</p>
            </div>
            <Link href="/membership/" className="btn btn-blue btn-sm">How to Become a Member →</Link>
          </div>
          <div className="info-grid">
            <div className="info-card">
              <div className="ic"><svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg></div>
              <h3>320+</h3>
              <p>Registered chapter members across three cohorts (SY, TY, Final Year)</p>
            </div>
            <div className="info-card">
              <div className="ic"><svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round"><path d="M12 2 3 14h7l-1 8 10-12h-7l1-8z" /></svg></div>
              <h3>60+</h3>
              <p>Active volunteers supporting event operations, design, and outreach each semester</p>
            </div>
            <div className="info-card">
              <div className="ic"><svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round"><path d="M12 2a5 5 0 0 0-5 5v3a5 5 0 0 0 10 0V7a5 5 0 0 0-5-5z" /><path d="M8 14v2a4 4 0 0 0 8 0v-2M12 20v2M9 22h6" /></svg></div>
              <h3>15+</h3>
              <p>Members with an active individual ACM Global Student Membership</p>
            </div>
          </div>
          <p style={{ color: "var(--muted)", fontSize: "13.5px", marginTop: "24px" }}>The full member directory, along with attendance and portfolio records, is available to signed-in members inside the <DashboardLink allowVisitors={false} showTextWhenSignedOut style={{ color: "var(--blue)", fontWeight: "600" }}>Member Dashboard</DashboardLink>.</p>
        </div>
      </section>
      <section className="cta-banner">
        <div className="wrap">
          <div>
            <h2>Interested in joining the committee next year?</h2>
            <p>Elections are held at the end of every chapter year — active members get first priority.</p>
          </div>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <a href="mailto:acmstudentchapter@indiraicem.ac.in" className="btn btn-outline">Ask the Secretary</a>
            <Link href="/membership/" className="btn btn-coral">Join as a Member</Link>
          </div>
        </div>
      </section>
    </>
  );
}
