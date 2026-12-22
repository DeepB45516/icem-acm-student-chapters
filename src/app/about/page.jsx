import Link from "next/link";
import { asset } from "@/components/siteAssets";

export const metadata = { title: "About | ICEM ACM Student Chapter" };

export default function AboutPage() {
  return (
    <>
      <section className="page-header">
        <div className="wrap">
          <div className="breadcrumb"><Link href="/">Home</Link> / About</div>
          <span className="eyebrow"><span className="dot" style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#0fa968", display: "inline-block" }} /> Est. under Dept. of AI &amp; Data Science</span>
          <h1>About the ACM Student Chapter</h1>
          <p>The ICEM Student Chapter of the Association for Computing Machinery (ACM) is the official student body of the Department of Artificial Intelligence &amp; Data Science, chartered to build a culture of hands-on learning, research, and community among computing students.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap content-narrow prose">
          <h2>Who we are</h2>
          <p>ACM is the world's largest educational and scientific computing society, and our chapter is its student-run presence at Indira College of Engineering and Management (ICEM), Pune. We exist to connect classroom learning with real, hands-on practice — through workshops, hackathons, research circles, and a peer-mentorship culture where senior students actively guide juniors.</p>
          <p>The chapter is run entirely by students, under the guidance of a Faculty Sponsor and Chapter Coordinator from the Department of AI &amp; Data Science, and operates in alignment with ACM's global chapter charter and code of conduct.</p>

          <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--radius)", padding: "24px 28px", marginTop: "24px", boxShadow: "0 8px 24px -14px var(--shadow)", display: "flex", alignItems: "center", gap: "24px", flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", background: "var(--surface-alt)", padding: "8px 14px", borderRadius: "10px", border: "1px solid var(--line)" }}>
              <img src={asset("indira-college-logo.png")} alt="Indira College of Engineering &amp; Management" style={{ height: "52px", width: "auto", display: "block" }} />
              <span style={{ width: "1px", height: "36px", background: "var(--line)", display: "inline-block" }} />
              <img src={asset("acm-icem-logo.png")} alt="ACM ICEM Student Chapter" style={{ height: "52px", width: "auto", display: "block" }} />
            </div>
            <div className="parent-affil-info" style={{ flex: "1" }}>
              <span style={{ fontSize: "11px", fontWeight: "700", color: "var(--coral)", textTransform: "uppercase", letterSpacing: ".04em", display: "block", marginBottom: "4px" }}>Parent Institution &amp; Affiliation</span>
              <h4 style={{ fontSize: "16px", fontWeight: "700", color: "var(--ink)", marginBottom: "4px" }}>Shree Chanakya Education Society (SCES)</h4>
              <p style={{ fontSize: "13px", color: "var(--muted)", margin: "0", lineHeight: "1.5" }}>Indira College of Engineering &amp; Management (ICEM), Parandwadi, Pune — Approved by AICTE, Recognized by Govt. of Maharashtra, and Affiliated to Savitribai Phule Pune University (SPPU). Department of AI &amp; Data Science.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section section-alt">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Guiding statements</span>
            <h2>Vision &amp; Mission</h2>
          </div>
          <div className="obj-grid">
            <div className="obj-card" style={{ borderTop: "3px solid var(--blue)" }}>
              <span className="num">Vision</span>
              <h3>Building the next generation of computing practitioners</h3>
              <p>To cultivate a thriving student community where curiosity about computing is met with the resources, mentorship, and opportunities to turn ideas into working systems — preparing every member for research, industry, and innovation.</p>
            </div>
            <div className="obj-card" style={{ borderTop: "3px solid var(--coral)" }}>
              <span className="num">Mission</span>
              <h3>Learn by building, teach by mentoring</h3>
              <p>To provide consistent, high-quality technical programming — workshops, hackathons, and paper reading circles — while fostering peer-to-peer mentorship, ethical computing practice, and active participation in the global ACM community.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">What we work toward</span>
            <h2>Chapter Objectives</h2>
          </div>
          <div className="obj-grid">
            <div className="obj-card">
              <span className="num">01</span>
              <h3>Skill Building</h3>
              <p>Run regular workshops and bootcamps across machine learning, web/app development, cloud, and competitive programming.</p>
            </div>
            <div className="obj-card">
              <span className="num">02</span>
              <h3>Competitive Exposure</h3>
              <p>Organise and encourage participation in hackathons, coding competitions, and inter-collegiate technical symposiums.</p>
            </div>
            <div className="obj-card">
              <span className="num">03</span>
              <h3>Research Culture</h3>
              <p>Sustain a student research and paper-reading circle, encouraging original student work at symposiums and conferences.</p>
            </div>
            <div className="obj-card">
              <span className="num">04</span>
              <h3>Peer Mentorship</h3>
              <p>Pair senior students with juniors for guided project work, interview preparation, and academic support.</p>
            </div>
            <div className="obj-card">
              <span className="num">05</span>
              <h3>Industry &amp; Alumni Ties</h3>
              <p>Bring in guest sessions from alumni and industry mentors, and connect members to internships and research opportunities.</p>
            </div>
            <div className="obj-card">
              <span className="num">06</span>
              <h3>ACM Global Engagement</h3>
              <p>Encourage individual ACM Student Membership and participation in ACM's Special Interest Groups (SIGs), Digital Library, and events.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="cta-banner">
        <div className="wrap">
          <div>
            <h2>Want to see who runs the chapter?</h2>
            <p>Meet the Executive Committee, our Faculty Sponsor, and the students behind every event.</p>
          </div>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <Link href="/committee/" className="btn btn-outline">View Committee</Link>
            <Link href="/membership/" className="btn btn-coral">Become a Member</Link>
          </div>
        </div>
      </section>
    </>
  );
}
