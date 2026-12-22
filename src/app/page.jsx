import Link from "next/link";
import { asset } from "@/components/siteAssets";
import { UpcomingEvents } from "@/components/ChapterEvents";
import DashboardLink from "@/components/DashboardLink";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div>
            <span className="hero-eyebrow"><span className="dot" /> Chapter Inception &amp; Charter 2026–27</span>
            <h1>Where curious minds turn code into impact</h1>
            <p>We're the ICEM ACM Student Chapter of the AI &amp; Data Science department — a home for students who'd rather build the thing than just read about it. Workshops, hackathons, and a community that pushes you further.</p>
            <div className="hero-actions">
              <Link href="/membership/" className="btn btn-coral">Join the Chapter</Link>
              <DashboardLink className="btn btn-blue" id="heroOpenDashBtn">Open Dashboard</DashboardLink>
              <Link href="/events/" className="btn btn-outline">Upcoming Events</Link>
            </div>
          </div>
          <div className="hero-visual">
            <img src={asset("icem-acm-hero-coding.png")} alt="ICEM ACM students collaborating in the computer lab" />
            <div className="hero-badge">
              <span className="num">40+</span>
              <span className="lbl">events run<br />since founding</span>
            </div>
          </div>
        </div>
      </section>
      <section className="affil-banner">
        <div className="wrap">
          <div className="affil-card">
            <div className="affil-logos-group">
              <div className="affil-crest-box" title="Shree Chanakya Education Society / Indira College of Engineering &amp; Management">
                <img src={asset("indira-college-logo.png")} alt="Indira College of Engineering &amp; Management" />
              </div>
              <div className="affil-connector">
                <span>&times;</span>
              </div>
              <div className="affil-crest-box" title="Association for Computing Machinery / ICEM ACM Student Chapter">
                <img src={asset("acm-icem-logo.png")} alt="ACM ICEM Student Chapter" />
              </div>
            </div>
            <div className="affil-info">
              <span className="affil-pill"><span className="dot" /> Official Academic Charter</span>
              <h3>Department of Artificial Intelligence &amp; Data Science</h3>
              <p>Chartered under the global Association for Computing Machinery (ACM) at Indira College of Engineering and Management (ICEM), Pune. Approved by AICTE, New Delhi &amp; Affiliated to Savitribai Phule Pune University (SPPU).</p>
            </div>
            <div className="affil-meta-badges">
              <div className="affil-badge-item">
                <b>SPPU Pune</b>
                <span>Affiliated Univ.</span>
              </div>
              <div className="affil-badge-item">
                <b>AICTE</b>
                <span>Govt. Approved</span>
              </div>
              <div className="affil-badge-item">
                <b>ACM Global</b>
                <span>Chartered 2026</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="services">
        <div className="wrap">
          <div className="svc-card">
            <div className="svc-icon"><svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round"><path d="M9 18V5l12-2v13M9 9l12-2" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" /></svg></div>
            <h3>Workshops &amp; Bootcamps</h3>
            <p>Hands-on sessions on ML, web dev, cloud and competitive programming, led by seniors and industry mentors.</p>
            <Link href="/events/" className="svc-link">See schedule ›</Link>
          </div>
          <div className="svc-card">
            <div className="svc-icon"><svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round"><path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z" /></svg></div>
            <h3>Hackathons &amp; Competitions</h3>
            <p>From 24-hour build sprints to inter-college contests — a team, a mentor pool, and prizes worth chasing.</p>
            <Link href="/events/" className="svc-link">Explore events ›</Link>
          </div>
          <div className="svc-card">
            <div className="svc-icon"><svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round"><path d="M12 2a5 5 0 0 0-5 5v3a5 5 0 0 0 10 0V7a5 5 0 0 0-5-5z" /><path d="M8 14v2a4 4 0 0 0 8 0v-2M12 20v2M9 22h6" /></svg></div>
            <h3>Research &amp; Publications</h3>
            <p>Peer-guided reading groups and paper write-ups, with a track record of student papers at student symposiums.</p>
            <Link href="/achievements/" className="svc-link">View resources &amp; papers ›</Link>
          </div>
        </div>
      </section>
      <section className="about" id="about">
        <div className="wrap">
          <div className="about-images">
            <div className="img-a"><img src={asset("icem-campus-building.png")} alt="Indira College of Engineering and Management campus building" /></div>
            <div className="img-b"><img src={asset("icem-acm-lab-session.png")} alt="ICEM ACM students attending a computer networking lab session" /></div>
          </div>
          <div>
            <span className="about-eyebrow">About the chapter</span>
            <h2>A community built by builders, for builders</h2>
            <p>Founded to give AI &amp; Data Science students a place to apply what they learn in the classroom, our chapter runs on peer teaching: seniors mentor juniors, project teams share their write-ups, and every event ends with something you can put in a portfolio.</p>
            <div className="about-stats">
              <div className="stat-item">
                <div className="stat-icon"><svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg></div>
                <div><b>320+ Members</b><span>across three cohorts</span></div>
              </div>
              <div className="stat-item">
                <div className="stat-icon"><svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round"><path d="M20 6 9 17l-5-5" /></svg></div>
                <div><b>40+ Events</b><span>hosted since 2022</span></div>
              </div>
            </div>
            <Link href="/committee/" className="btn btn-blue">Meet the Committee</Link>
          </div>
        </div>
      </section>
      <section className="events" id="events">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">What's coming up</span>
            <h2>Upcoming chapter events</h2>
          </div>
          <UpcomingEvents home />
        </div>
      </section>
      <section className="resources" id="resources">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Knowledge &amp; Repositories</span>
            <h2>Curated Chapter Resources</h2>
          </div>
          <Link href="/login/" className="btn btn-outline">Sign in for chapter resources</Link>
        </div>
      </section>
      <section className="team" id="team">
        <div className="wrap">
          <div className="section-head" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "16px" }}>
            <div>
              <span className="eyebrow">Chapter Leadership (2026–27)</span>
              <h2>Executive Office Bearers</h2>
              <p style={{ color: "var(--muted)", fontSize: "14.5px", marginTop: "4px" }}>Appointed in consultation with the HOD and Faculty Members of Dept. of AI &amp; DS.</p>
            </div>
            <Link href="/committee/" className="btn btn-blue btn-sm">View Full Committee &amp; Faculty Sponsor →</Link>
          </div>
          <div className="team-grid">

            <div className="team-card" style={{ borderTop: "3px solid var(--ink)" }}>
              <div className="team-avatar" style={{ background: "linear-gradient(135deg,#e0e7ff,#c7d2fe)", color: "var(--blue)" }}>MT</div>
              <h3>Dr Manjusha Tatiya</h3>
              <div className="team-role" style={{ color: "var(--blue)" }}>HOD</div>
              <p className="team-bio">Head of Department, AI &amp; DS. Guiding academic alignment, institutional support, and chapter leadership.</p>
            </div>


            <div className="team-card" style={{ borderTop: "3px solid var(--ink)" }}>
              <div className="team-avatar" style={{ background: "linear-gradient(135deg,#e0e7ff,#c7d2fe)", color: "var(--blue)" }}>SB</div>
              <h3>Dr. S. D. Babar</h3>
              <div className="team-role" style={{ color: "var(--blue)" }}>ACM Student Chapter Coordinator &amp; Financer</div>
              <p className="team-bio">Chapter Coordinator &amp; Financer, Dept. of AI &amp; DS. Overseeing chapter coordination, finance, and student mentorship.</p>
            </div>


            <div className="team-card" style={{ borderTop: "3px solid var(--coral)" }}>
              <div className="team-avatar" style={{ color: "var(--coral)" }}>PS</div>
              <h3>Parth Sawant</h3>
              <div className="team-role">Chair</div>
              <p className="team-bio">Leading chapter vision, executive operations, and inter-collegiate technical symposiums.</p>
            </div>


            <div className="team-card" style={{ borderTop: "3px solid var(--blue)" }}>
              <div className="team-avatar" style={{ color: "var(--blue)" }}>SM</div>
              <h3>Samruddhi Morde</h3>
              <div className="team-role" style={{ color: "var(--blue)" }}>Vice Chair</div>
              <p className="team-bio">Coordinating day-to-day chapter initiatives, community outreach, and event scheduling.</p>
            </div>


            <div className="team-card" style={{ borderTop: "3px solid #7c3aed" }}>
              <div className="team-avatar" style={{ color: "#7c3aed" }}>AT</div>
              <h3>Aaditya Topare</h3>
              <div className="team-role" style={{ color: "#7c3aed" }}>Secretary</div>
              <p className="team-bio">Managing official communications, event proceedings, meeting minutes, and chapter records.</p>
            </div>


            <div className="team-card" style={{ borderTop: "3px solid var(--coral)" }}>
              <div className="team-avatar" style={{ color: "var(--coral)" }}>DB</div>
              <h3>Deep Biswas</h3>
              <div className="team-role">Webmaster</div>
              <p className="team-bio">Directing web development, registration portals, GitHub repositories, and tech infrastructure.</p>
            </div>


            <div className="team-card" style={{ borderTop: "3px solid #0fa968" }}>
              <div className="team-avatar" style={{ color: "#0fa968" }}>SK</div>
              <h3>Shridhar Kumbhar</h3>
              <div className="team-role" style={{ color: "#0fa968" }}>Treasurer</div>
              <p className="team-bio">Managing chapter budgeting, financial allocation, sponsorships, and hackathon prize funds.</p>
            </div>


            <div className="team-card" style={{ borderTop: "3px solid var(--blue)" }}>
              <div className="team-avatar" style={{ color: "var(--blue)" }}>KU</div>
              <h3>Khushi Umathe</h3>
              <div className="team-role" style={{ color: "var(--blue)" }}>Membership Chair</div>
              <p className="team-bio">Spearheading student onboarding, membership growth, student relations, and inclusive engagement.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="cta-banner" id="membership">
        <div className="wrap">
          <div>
            <h2>Ready to build something with us?</h2>
            <p>Membership is free for all AI &amp; Data Science students. Gain instant access to all workshop repos, mentors, and hackathon teams.</p>
          </div>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <Link href="/login/" className="btn btn-outline">Already a Member? Sign In</Link>
            <Link href="/membership/" className="btn btn-coral">Apply for Free Membership</Link>
          </div>
        </div>
      </section>
    </>
  );
}
