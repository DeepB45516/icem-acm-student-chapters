import Link from "next/link";

export const metadata = { title: "Membership | ICEM ACM Student Chapter" };

export default function MembershipPage() {
  return (
    <>
      <section className="page-header">
        <div className="wrap">
          <div className="breadcrumb"><Link href="/">Home</Link> / Membership</div>
          <span className="eyebrow">Free to join · Open to all years</span>
          <h1>ACM Membership Information</h1>
          <p>There are two levels of membership open to you: free Chapter membership at ICEM, and optional individual ACM Global Student Membership through acm.org.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Two ways to be involved</span>
            <h2>Membership Levels</h2>
          </div>
          <div className="obj-grid">
            <div className="obj-card" style={{ borderTop: "3px solid var(--blue)" }}>
              <span className="num">Chapter</span>
              <h3>ICEM ACM Student Chapter Membership</h3>
              <p>Free for every enrolled student of the Dept. of AI &amp; Data Science. Grants access to all chapter workshops, hackathons, the Member Dashboard, mentorship, and event resources. Sign up in under two minutes.</p>
            </div>
            <div className="obj-card" style={{ borderTop: "3px solid var(--coral)" }}>
              <span className="num">Global</span>
              <h3>ACM Global Student Membership</h3>
              <p>An optional, individual membership with ACM directly (acm.org) — includes the ACM Digital Library, Special Interest Group (SIG) access, ACM publications, and eligibility for ACM scholarships and global student competitions.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section section-alt">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Why join</span>
            <h2>Member Benefits</h2>
          </div>
          <div className="info-grid">
            <div className="info-card">
              <div className="ic"><svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round"><path d="M9 18V5l12-2v13M9 9l12-2" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" /></svg></div>
              <h3>Priority Event Access</h3>
              <p>First access and reserved seats for workshops, hackathons, and seminar RSVPs.</p>
            </div>
            <div className="info-card">
              <div className="ic"><svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round"><path d="M12 2a5 5 0 0 0-5 5v3a5 5 0 0 0 10 0V7a5 5 0 0 0-5-5z" /><path d="M8 14v2a4 4 0 0 0 8 0v-2M12 20v2M9 22h6" /></svg></div>
              <h3>Mentorship</h3>
              <p>Direct access to senior-student mentors for projects, interviews, and research guidance.</p>
            </div>
            <div className="info-card">
              <div className="ic"><svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round"><path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z" /></svg></div>
              <h3>Hackathon Teams</h3>
              <p>Get matched into hackathon teams and access starter boilerplates and mentor pools.</p>
            </div>
            <div className="info-card">
              <div className="ic"><svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round"><path d="M20 6 9 17l-5-5" /></svg></div>
              <h3>Certificates</h3>
              <p>Participation and achievement certificates recognised by the department for co-curricular credit.</p>
            </div>
            <div className="info-card">
              <div className="ic"><svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg></div>
              <h3>Community</h3>
              <p>A network of 320+ peers, plus alumni who return as mentors and guest speakers.</p>
            </div>
            <div className="info-card">
              <div className="ic"><svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg></div>
              <h3>Digital Library (via ACM Global)</h3>
              <p>Full-text access to ACM's research library and publications, for individual ACM student members.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Getting started</span>
            <h2>How to Join</h2>
          </div>
          <div className="steps-row">
            <div className="step-box">
              <div className="stepnum">1</div>
              <h3>Register on the Chapter Portal</h3>
              <p>Fill in your name, year, and department details to create your chapter membership — free and instant.</p>
            </div>
            <div className="step-box">
              <div className="stepnum">2</div>
              <h3>Get Verified</h3>
              <p>The Membership Chair confirms your enrollment and adds you to the general body.</p>
            </div>
            <div className="step-box">
              <div className="stepnum">3</div>
              <h3>(Optional) Join ACM Globally</h3>
              <p>Sign up for individual ACM Student Membership on acm.org for the Digital Library and SIG access.</p>
            </div>
          </div>
          <div style={{ marginTop: "38px", display: "flex", gap: "14px", flexWrap: "wrap" }}>
            <Link href="/login/" className="btn btn-coral">Sign In to Chapter Portal</Link> <Link href="/login/?tab=register" className="btn btn-blue">Register for Chapter Access</Link>
            <a href="https://www.acm.org/membership/student-membership" target="_blank" rel="noopener" className="btn btn-outline">Join ACM Globally ↗</a>
          </div>
        </div>
      </section>
    </>
  );
}
